<?php
/*
 * qvm2 — استقبال نموذج التواصل ونموذج الانضمام للشبكة.
 * يعمل على استضافة تدعم PHP (مثل هوستنقر). لا يعمل في المعاينة المحلية.
 * عدّل عنوان الاستلام أدناه، ويُفضّل أن يكون المرسل بريداً على نفس الدومين.
 */

$TO   = 'art@mbakur.com';          // من يستلم الطلبات
$FROM = 'no-reply@mbakur.com';     // بريد على نفس الدومين، يُنشأ في هوستنقر

$P = (($_POST['lang'] ?? '') === 'en') ? 'en/' : '';   // النموذج الإنجليزي يرجع لصفحات en/
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: index.html'); exit; }

// فخ للبرامج الآلية: الحقل مخفي عن البشر
if (!empty($_POST['website'])) { header('Location: ' . $P . 'thanks.html'); exit; }
if (empty($_POST['consent'])) { header('Location: ' . $P . (($_POST['form'] ?? '') === 'audit' ? 'audit.html' : 'contact.html')); exit; }

function clean($v) {
  if (is_array($v)) { return implode('، ', array_map('clean', $v)); }
  $v = trim((string)$v);
  $v = str_replace(array("\r", "\n"), ' ', $v);
  return mb_substr(strip_tags($v), 0, 2000);
}

// استبيان التشخيص (audit.html): كل الأقسام في رسالة واحدة، ويرجع لنفس الصفحة
if (($_POST['form'] ?? '') === 'audit') {
  $sections = array(
  'عرّفنا عليك' => array('name' => 'الاسم والدور', 'organization' => 'اسم المنشأة', 'phone' => 'الجوال', 'email' => 'البريد (اختياري)', 'activity' => 'النشاط والمدينة', 'links' => 'روابط حساباتك'),
  'الهدف والفريق والقنوات' => array('s1q1' => 'وش أهم هدف من حساباتك؟', 's1q2' => 'مين يشتغل عليها، ووش دور كل شخص؟', 's1q3' => 'المنصات اللي تستخدمونها فعلًا', 's1q4' => 'لغة المحتوى', 's1q5' => 'كم منشور في الأسبوع؟', 's1q6' => 'أي منصة أهم لك الآن، وليش؟'),
  'الحملة ومسار العميل' => array('s2q1' => 'وش تبغاهم يسوون؟', 's2q2' => 'وين توصّلهم؟ رابط، واتساب، موقع', 's2q3' => 'وش يصير الآن من أول رسالة إلى الدفع، خطوة خطوة؟', 's2q4' => 'كم من كل 10 يصيرون عملاء؟', 's2q5' => 'وين يضيع أغلبهم؟', 's2q6' => 'كيف تتمنى يكون هذا المسار؟'),
  'الأفكار والتخطيط' => array('s3q1' => 'كيف تطلع أفكار المحتوى عندكم؟', 's3q2' => 'من وين تجي؟ ترند، منافس، أسئلة العملاء', 's3q3' => 'هل تخططون مقدمًا؟ لكم يوم، وبأي أداة؟', 's3q4' => 'كل كم تخططون؟', 's3q5' => 'وش أكثر شيء ياخذ وقتكم في التخطيط؟'),
  'الإنتاج' => array('s4q1' => 'كيف يتجهز المنشور من البداية للنهاية؟', 's4q2' => 'وش تنتجون؟', 's4q3' => 'أدوات التصميم', 's4q4' => 'أدوات المونتاج', 's4q5' => 'وين يتعطل الفيديو: التصوير، المونتاج، أو النشر؟', 's4q6' => 'كم ياخذ الفيديو الواحد؟', 's4q7' => 'كم فيديو في الأسبوع؟'),
  'الاعتماد والنشر' => array('s5q1' => 'مين يعتمد المحتوى قبل النشر، وكيف؟', 's5q2' => 'كيف تنشرون؟ يدوي أو بأداة جدولة', 's5q3' => 'كل كم تنشرون؟', 's5q4' => 'كيف تختارون وقت النشر؟', 's5q5' => 'وين يصير التأخير بين «جاهز» و«منشور»؟'),
  'الرسائل والتعليقات' => array('s6q1' => 'وش يصير لما توصلكم رسالة أو تعليق؟', 's6q2' => 'كم رسالة في اليوم؟', 's6q3' => 'كم ياخذ الرد؟', 's6q4' => 'مين يرد، وفي أي ساعات؟', 's6q5' => 'وش أكثر شيء يسألون عنه؟', 's6q6' => 'وين تتسجل بيانات من يستفسر، ومين يتابعه إذا سكت؟'),
  'القياس والتقارير' => array('s7q1' => 'كيف تعرفون إن حساباتكم ناجحة؟', 's7q2' => 'وش تقيسون فعلًا؟', 's7q3' => 'أداة القياس', 's7q4' => 'آخر تقرير متى كان؟', 's7q5' => 'مين يشوف التقرير، ووش القرار اللي يطلع منه؟', 's7q6' => 'كم ياخذ تجهيز التقرير؟'),
  'الأدوات والعقبات والأمنية' => array('s8q1' => 'الأدوات اللي تستخدمونها وتكلفتها تقريبًا', 's8q2' => 'لو تنحل ثلاث مشاكل بكرة، وش تكون؟', 's8q3' => 'كم ساعة بالأسبوع تاخذ الحسابات؟', 's8q4' => 'متوسط ربحك من العميل', 's8q5' => 'جربتم أدوات ذكاء اصطناعي؟ وش نفع ووش ما نفع؟', 's8q6' => 'كيف يكون النجاح بعد 6 أشهر؟'),
  );
  $out = array();
  foreach ($sections as $title => $fields) {
    $out[] = '== ' . $title . ' ==';
    foreach ($fields as $key => $label) { $v = clean($_POST[$key] ?? ''); $out[] = $label . "\n" . ($v === '' ? '—' : $v) . "\n"; }
  }
  $subject = 'استبيان تشخيص — ' . clean($_POST['organization'] ?? '');
  // base64 لأن الإجابات الطويلة تتجاوز حد طول السطر في البريد
  $headers = array('From: ' . $FROM, 'MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: base64');
  $reply = filter_var($_POST['email'] ?? '', FILTER_VALIDATE_EMAIL);
  if ($reply) { $headers[] = 'Reply-To: ' . $reply; }
  $ok = mail($TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', chunk_split(base64_encode(implode("\n", $out))), implode("\r\n", $headers));
  header('Location: ' . $P . ($ok ? 'audit.html?sent=1' : 'audit.html?error=1'));
  exit;
}

$form = ($_POST['form'] ?? '') === 'join' ? 'join' : 'contact';
$labels = $form === 'join'
  ? array('name' => 'الاسم', 'city' => 'المدينة', 'specialty' => 'التخصص', 'level' => 'المستوى', 'portfolio' => 'رابط الأعمال', 'phone' => 'الجوال', 'availability' => 'التوفر')
  : array('name' => 'الاسم', 'organization' => 'الجهة', 'role' => 'المنصب', 'phone' => 'الجوال', 'email' => 'البريد', 'needs' => 'ما يحتاجونه', 'challenge' => 'التحدي', 'start' => 'موعد البدء', 'budget' => 'الميزانية التقريبية', 'source' => 'كيف عرفونا');

$lines = array();
foreach ($labels as $key => $label) {
  $lines[] = $label . ': ' . clean($_POST[$key] ?? '');
}
$body = implode("\n", $lines) . "\n\nأُرسل من: " . clean($_SERVER['HTTP_REFERER'] ?? '');

$subject = $form === 'join' ? 'طلب انضمام للشبكة — ' . clean($_POST['name'] ?? '') : 'طلب جلسة تعارف — ' . clean($_POST['organization'] ?? '');
$headers = array(
  'From: ' . $FROM,
  'Content-Type: text/plain; charset=UTF-8',
);
$reply = filter_var($_POST['email'] ?? '', FILTER_VALIDATE_EMAIL);
if ($reply) { $headers[] = 'Reply-To: ' . $reply; }

$ok = mail($TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers));
header('Location: ' . $P . ($ok ? 'thanks.html' : 'contact.html?error=1'));
exit;
