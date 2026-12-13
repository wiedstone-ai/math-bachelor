const SPREADSHEET_ID = '1rcWgjUJC4fkieoaAQT9Mw9gB1TCeCnWELfLxoSeBPBw';

function getSS() {
  return SpreadsheetApp.openById(SPREADSHEET_ID);
}

function setupSheets() {
  const ss = getSS();
  const defs = {
    users: ['id', 'email', 'full_name', 'birth_date', 'password_hash', 'level', 'xp', 'created_at'],
    user_progress: ['user_id', 'module_id', 'lesson_read', 'quiz_best_score', 'quiz_attempts', 'completed', 'updated_at'],
    quiz_history: ['id', 'user_id', 'module_id', 'score', 'total_questions', 'xp_earned', 'taken_at'],
    user_settings: ['user_id', 'reminder_enabled', 'reminder_channel', 'reminder_target', 'discord_mode', 'reminder_hour', 'reminder_minute', 'updated_at'],
    admin: ['key', 'value']
  };

  Object.keys(defs).forEach(function (name) {
    let sh = ss.getSheetByName(name);
    if (!sh) {
      sh = ss.insertSheet(name);
      sh.appendRow(defs[name]);
      if (name === 'admin') {
        sh.appendRow(['admin_password', 'wwwwwwww']);
      }
    } else if (sh.getLastRow() === 0) {
      sh.appendRow(defs[name]);
      if (name === 'admin') {
        sh.appendRow(['admin_password', 'wwwwwwww']);
      }
    }
  });
  return ss;
}

function getSheetObjects(sh) {
  const values = sh.getDataRange().getValues();
  if (values.length < 2) return [];
  const headers = values[0];
  const rows = [];
  for (let i = 1; i < values.length; i++) {
    const obj = { _row: i + 1 };
    for (let j = 0; j < headers.length; j++) {
      obj[headers[j]] = values[i][j];
    }
    rows.push(obj);
  }
  return rows;
}

function sanitizeUser(u) {
  return {
    id: Number(u.id),
    email: String(u.email),
    full_name: String(u.full_name),
    birth_date: String(u.birth_date),
    level: Number(u.level) || 1,
    xp: Number(u.xp) || 0,
    created_at: String(u.created_at || '')
  };
}

function calculateLevel(xp) {
  return Math.floor(Math.max(0, Number(xp) || 0) / 100) + 1;
}

function buildUserBundle(ss, userRow) {
  const uid = Number(userRow.id);
  const progRows = getSheetObjects(ss.getSheetByName('user_progress')).filter(function (r) {
    return Number(r.user_id) === uid;
  });
  const progress = {};
  progRows.forEach(function (r) {
    progress[String(r.module_id)] = {
      user_id: uid,
      module_id: String(r.module_id),
      lesson_read: Number(r.lesson_read) || 0,
      quiz_best_score: Number(r.quiz_best_score) || 0,
      quiz_attempts: Number(r.quiz_attempts) || 0,
      completed: Number(r.completed) || 0,
      updated_at: String(r.updated_at || '')
    };
  });

  const histRows = getSheetObjects(ss.getSheetByName('quiz_history'))
    .filter(function (r) { return Number(r.user_id) === uid; })
    .sort(function (a, b) { return Number(b.id) - Number(a.id); })
    .slice(0, 30)
    .map(function (r) {
      return {
        id: Number(r.id),
        user_id: uid,
        module_id: String(r.module_id),
        score: Number(r.score),
        total_questions: Number(r.total_questions),
        xp_earned: Number(r.xp_earned),
        taken_at: String(r.taken_at || '')
      };
    });

  const setRow = getSheetObjects(ss.getSheetByName('user_settings')).find(function (r) {
    return Number(r.user_id) === uid;
  });
  const settings = setRow ? {
    user_id: uid,
    reminder_enabled: Number(setRow.reminder_enabled) || 0,
    reminder_channel: String(setRow.reminder_channel || 'telegram'),
    reminder_target: String(setRow.reminder_target || ''),
    discord_mode: String(setRow.discord_mode || 'webhook'),
    reminder_hour: Number(setRow.reminder_hour) || 19,
    reminder_minute: Number(setRow.reminder_minute) || 0
  } : {
    user_id: uid,
    reminder_enabled: 0,
    reminder_channel: 'telegram',
    reminder_target: '',
    discord_mode: 'webhook',
    reminder_hour: 19,
    reminder_minute: 0
  };

  return {
    user: sanitizeUser(userRow),
    progress: progress,
    history: histRows,
    settings: settings
  };
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return jsonOut({ ok: true, status: 'Math Bachelor GAS Database Aktif' });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const body = JSON.parse(e.postData.contents || '{}');
    const action = body.action;
    const ss = setupSheets();
    const usersSh = ss.getSheetByName('users');
    const now = new Date().toISOString();

    if (action === 'ping') {
      return jsonOut({ ok: true, status: 'pong' });
    }

    if (action === 'register') {
      const email = String(body.email || '').trim().toLowerCase();
      const users = getSheetObjects(usersSh);
      if (users.some(function (u) { return String(u.email).trim().toLowerCase() === email; })) {
        return jsonOut({ ok: false, error: 'Email sudah terdaftar. Silakan masuk (Login).' });
      }
      const nextId = users.reduce(function (m, u) { return Math.max(m, Number(u.id) || 0); }, 0) + 1;
      usersSh.appendRow([
        nextId,
        email,
        String(body.fullName || '').trim(),
        String(body.birthDate || ''),
        String(body.passwordHash || ''),
        1,
        0,
        now
      ]);
      const created = {
        id: nextId,
        email: email,
        full_name: String(body.fullName || '').trim(),
        birth_date: String(body.birthDate || ''),
        level: 1,
        xp: 0,
        created_at: now
      };
      return jsonOut({ ok: true, bundle: buildUserBundle(ss, created) });
    }

    if (action === 'login') {
      const email = String(body.email || '').trim().toLowerCase();
      const userRow = getSheetObjects(usersSh).find(function (u) {
        return String(u.email).trim().toLowerCase() === email;
      });
      if (!userRow) return jsonOut({ ok: false, error: 'Email tidak ditemukan.' });
      if (String(userRow.password_hash) !== String(body.passwordHash || '')) {
        return jsonOut({ ok: false, error: 'Password salah.' });
      }
      return jsonOut({ ok: true, bundle: buildUserBundle(ss, userRow) });
    }

    if (action === 'getUserBundle') {
      const uid = Number(body.userId);
      const userRow = getSheetObjects(usersSh).find(function (u) { return Number(u.id) === uid; });
      if (!userRow) return jsonOut({ ok: false, error: 'Akun tidak ditemukan.' });
      return jsonOut({ ok: true, bundle: buildUserBundle(ss, userRow) });
    }

    if (action === 'changePassword') {
      const uid = Number(body.userId);
      const userRow = getSheetObjects(usersSh).find(function (u) { return Number(u.id) === uid; });
      if (!userRow) return jsonOut({ ok: false, error: 'Akun peserta tidak ditemukan.' });
      if (String(userRow.password_hash) !== String(body.oldHash || '')) {
        return jsonOut({ ok: false, error: 'Password lama tidak sesuai.' });
      }
      usersSh.getRange(userRow._row, 5).setValue(String(body.newHash || ''));
      return jsonOut({ ok: true });
    }

    if (action === 'markLessonRead') {
      const uid = Number(body.userId);
      const moduleId = String(body.moduleId);
      const userRow = getSheetObjects(usersSh).find(function (u) { return Number(u.id) === uid; });
      if (!userRow) return jsonOut({ ok: false, error: 'Akun tidak ditemukan.' });

      const progSh = ss.getSheetByName('user_progress');
      const existing = getSheetObjects(progSh).find(function (r) {
        return Number(r.user_id) === uid && String(r.module_id) === moduleId;
      });

      let xpAdded = 0;
      if (!existing) {
        progSh.appendRow([uid, moduleId, 1, 0, 0, 0, now]);
        xpAdded = 25;
      } else if (Number(existing.lesson_read) !== 1) {
        progSh.getRange(existing._row, 3).setValue(1);
        progSh.getRange(existing._row, 7).setValue(now);
        xpAdded = 25;
      }

      if (xpAdded > 0) {
        const newXp = (Number(userRow.xp) || 0) + xpAdded;
        const newLv = calculateLevel(newXp);
        usersSh.getRange(userRow._row, 6).setValue(newLv);
        usersSh.getRange(userRow._row, 7).setValue(newXp);
        userRow.xp = newXp;
        userRow.level = newLv;
      }
      return jsonOut({ ok: true, xpAdded: xpAdded, bundle: buildUserBundle(ss, userRow) });
    }

    if (action === 'recordQuizAttempt') {
      const uid = Number(body.userId);
      const moduleId = String(body.moduleId);
      const score = Number(body.score);
      const totalQ = Number(body.totalQuestions);
      const userRow = getSheetObjects(usersSh).find(function (u) { return Number(u.id) === uid; });
      if (!userRow) return jsonOut({ ok: false, error: 'Akun tidak ditemukan.' });

      const progSh = ss.getSheetByName('user_progress');
      const existing = getSheetObjects(progSh).find(function (r) {
        return Number(r.user_id) === uid && String(r.module_id) === moduleId;
      });

      const passed = score / totalQ >= 0.6;
      const prevBest = existing ? Number(existing.quiz_best_score) || 0 : 0;
      const newBest = Math.max(prevBest, score);

      let xpEarned = 10;
      if (score > prevBest) xpEarned += (score - prevBest) * 20;
      if (passed && (!existing || Number(existing.completed) !== 1)) xpEarned += 30;

      if (!existing) {
        progSh.appendRow([uid, moduleId, 1, newBest, 1, passed ? 1 : 0, now]);
      } else {
        const wasDone = Number(existing.completed) === 1;
        progSh.getRange(existing._row, 4).setValue(newBest);
        progSh.getRange(existing._row, 5).setValue((Number(existing.quiz_attempts) || 0) + 1);
        progSh.getRange(existing._row, 6).setValue((wasDone || passed) ? 1 : 0);
        progSh.getRange(existing._row, 7).setValue(now);
      }

      const histSh = ss.getSheetByName('quiz_history');
      const histRows = getSheetObjects(histSh);
      const nextHistId = histRows.reduce(function (m, h) { return Math.max(m, Number(h.id) || 0); }, 0) + 1;
      histSh.appendRow([nextHistId, uid, moduleId, score, totalQ, xpEarned, now]);

      const newXp = (Number(userRow.xp) || 0) + xpEarned;
      const newLv = calculateLevel(newXp);
      usersSh.getRange(userRow._row, 6).setValue(newLv);
      usersSh.getRange(userRow._row, 7).setValue(newXp);
      userRow.xp = newXp;
      userRow.level = newLv;

      return jsonOut({
        ok: true,
        xpEarned: xpEarned,
        passed: passed,
        newBest: newBest,
        bundle: buildUserBundle(ss, userRow)
      });
    }

    if (action === 'saveSettings') {
      const uid = Number(body.userId);
      const setSh = ss.getSheetByName('user_settings');
      const existing = getSheetObjects(setSh).find(function (r) { return Number(r.user_id) === uid; });
      const rowVals = [
        uid,
        body.enabled ? 1 : 0,
        String(body.channel || 'telegram'),
        String(body.target || '').trim(),
        String(body.discordMode || 'webhook'),
        Number(body.hour || 19),
        Number(body.minute || 0),
        now
      ];
      if (!existing) {
        setSh.appendRow(rowVals);
      } else {
        setSh.getRange(existing._row, 1, 1, 8).setValues([rowVals]);
      }
      return jsonOut({ ok: true });
    }

    if (action === 'adminLogin') {
      const adminRows = getSheetObjects(ss.getSheetByName('admin'));
      const passRow = adminRows.find(function (r) { return String(r.key).trim() === 'admin_password'; });
      const expected = passRow ? String(passRow.value) : 'wwwwwwww';
      if (String(body.password || '') !== expected) {
        return jsonOut({ ok: false, error: 'Password admin salah.' });
      }
      const users = getSheetObjects(usersSh);
      const progs = getSheetObjects(ss.getSheetByName('user_progress'));
      const doneMap = {};
      progs.forEach(function (p) {
        if (Number(p.completed) === 1) {
          const uid = Number(p.user_id);
          doneMap[uid] = (doneMap[uid] || 0) + 1;
        }
      });
      const resultUsers = users.map(function (u) {
        const su = sanitizeUser(u);
        su.completed_modules = doneMap[su.id] || 0;
        return su;
      }).sort(function (a, b) {
        return (b.xp - a.xp) || (a.id - b.id);
      });
      return jsonOut({ ok: true, users: resultUsers });
    }

    if (action === 'getStats') {
      const usersCount = Math.max(0, usersSh.getLastRow() - 1);
      const progressCount = Math.max(0, ss.getSheetByName('user_progress').getLastRow() - 1);
      const historyCount = Math.max(0, ss.getSheetByName('quiz_history').getLastRow() - 1);
      return jsonOut({ ok: true, stats: { usersCount: usersCount, progressCount: progressCount, historyCount: historyCount } });
    }

    return jsonOut({ ok: false, error: 'Action tidak dikenal: ' + action });
  } catch (err) {
    return jsonOut({ ok: false, error: err.message });
  } finally {
    lock.releaseLock();
  }
}
