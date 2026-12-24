<?php
declare(strict_types=1);

// Prevent exposing raw PHP errors or stack traces to end users
ini_set('display_errors', '0');
error_reporting(E_ALL);

// Accept only POST requests; redirect direct GET/other access to registration form
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    header('Location: /register.html');
    exit;
}

// Set Indian Standard Time for registration timestamp
date_default_timezone_set('Asia/Kolkata');

/**
 * Safely escape output for HTML rendering.
 */
function e(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES, 'UTF-8');
}

/**
 * Retrieve and trim a string POST field.
 */
function getPostString(string $key): string
{
    $value = $_POST[$key] ?? '';
    return is_string($value) ? trim($value) : '';
}

/**
 * Render an error page matching the application design system.
 *
 * @param string   $title
 * @param string   $subtitle
 * @param string[] $errors
 * @param int      $statusCode
 */
function renderErrorPage(string $title, string $subtitle, array $errors, int $statusCode = 422): never
{
    http_response_code($statusCode);
    ?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registration Error – CodeSprint 2026</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/style.css">
</head>
<body>
    <div class="pass-shell">
        <div class="error-card" role="alert">
            <h1><?= e($title) ?></h1>
            <p><?= e($subtitle) ?></p>
            <ul class="error-list">
                <?php foreach ($errors as $error): ?>
                    <li><?= e($error) ?></li>
                <?php endforeach; ?>
            </ul>
            <a href="/register.html" class="btn btn-primary">Back to Registration Form</a>
        </div>
    </div>
</body>
</html>
    <?php
    exit;
}

$allowedTracks = [
    'AI & Machine Learning',
    'Web & Cloud Engineering',
    'Cybersecurity & Privacy',
    'Open Innovation',
];

$allowedRoles = [
    'Developer',
    'ML / Data Engineer',
    'UI/UX Designer',
    'Security / QA',
];

$errors = [];

// Extract and trim primary fields
$teamName        = getPostString('team_name');
$collegeName     = getPostString('college_name');
$hackathonTrack  = getPostString('hackathon_track');
$githubUrl       = getPostString('github_url');
$projectAbstract = getPostString('project_abstract');

$leaderName      = getPostString('leader_name');
$leaderEmail     = getPostString('leader_email');
$leaderPhone     = getPostString('leader_phone');

// Validate Team Information
if ($teamName === '') {
    $errors[] = 'Team Name is required.';
} elseif (mb_strlen($teamName, 'UTF-8') > 100) {
    $errors[] = 'Team Name must not exceed 100 characters.';
}

if ($collegeName === '') {
    $errors[] = 'College / Institution Name is required.';
} elseif (mb_strlen($collegeName, 'UTF-8') > 150) {
    $errors[] = 'College / Institution Name must not exceed 150 characters.';
}

if (!in_array($hackathonTrack, $allowedTracks, true)) {
    $errors[] = 'Please select a valid Hackathon Track.';
}

if ($githubUrl === '') {
    $errors[] = 'GitHub Repository URL is required.';
} elseif (
    !str_starts_with($githubUrl, 'https://github.com/') ||
    filter_var($githubUrl, FILTER_VALIDATE_URL) === false ||
    !preg_match('/^https:\/\/github\.com\/[A-Za-z0-9_.-]+(?:\/[A-Za-z0-9_.-]+)*\/?$/', $githubUrl)
) {
    $errors[] = 'GitHub Repository URL must be a valid HTTPS link starting with https://github.com/.';
}

if ($projectAbstract === '') {
    $errors[] = 'Project Idea / Abstract is required.';
} elseif (mb_strlen($projectAbstract, 'UTF-8') > 250) {
    $errors[] = 'Project Idea / Abstract must not exceed 250 characters.';
}

// Validate Team Leader Information
if ($leaderName === '') {
    $errors[] = 'Team Leader Full Name is required.';
} elseif (mb_strlen($leaderName, 'UTF-8') > 100) {
    $errors[] = 'Team Leader Full Name must not exceed 100 characters.';
}

$seenEmails = [];

if ($leaderEmail === '' || filter_var($leaderEmail, FILTER_VALIDATE_EMAIL) === false) {
    $errors[] = 'Please provide a valid Team Leader Email Address.';
} else {
    $seenEmails[strtolower($leaderEmail)] = true;
}

if (!preg_match('/^\d{10}$/', $leaderPhone)) {
    $errors[] = 'Team Leader Phone Number must contain exactly 10 digits.';
}

// Validate Dynamic Teammates
$rawNames  = $_POST['member_name'] ?? [];
$rawEmails = $_POST['member_email'] ?? [];
$rawRoles  = $_POST['member_role'] ?? [];

$teammates = [];

$hasAnyTeammateField = isset($_POST['member_name']) || isset($_POST['member_email']) || isset($_POST['member_role']);

if ($hasAnyTeammateField) {
    if (!is_array($rawNames) || !is_array($rawEmails) || !is_array($rawRoles)) {
        $errors[] = 'Invalid teammate data format submitted.';
    } else {
        $countNames  = count($rawNames);
        $countEmails = count($rawEmails);
        $countRoles  = count($rawRoles);

        if ($countNames !== $countEmails || $countNames !== $countRoles) {
            $errors[] = 'Incomplete teammate submission detected.';
        } elseif ($countNames > 3) {
            $errors[] = 'A maximum of 3 additional teammates (4 total team members) is allowed.';
        } else {
            for ($i = 0; $i < $countNames; $i++) {
                $num   = $i + 1;
                $mName = is_string($rawNames[$i]) ? trim($rawNames[$i]) : '';
                $mMail = is_string($rawEmails[$i]) ? trim($rawEmails[$i]) : '';
                $mRole = is_string($rawRoles[$i]) ? trim($rawRoles[$i]) : '';

                if ($mName === '') {
                    $errors[] = "Teammate #{$num}: Full Name is required.";
                } elseif (mb_strlen($mName, 'UTF-8') > 100) {
                    $errors[] = "Teammate #{$num}: Full Name must not exceed 100 characters.";
                }

                if ($mMail === '' || filter_var($mMail, FILTER_VALIDATE_EMAIL) === false) {
                    $errors[] = "Teammate #{$num}: Please provide a valid Email Address.";
                } else {
                    $normalized = strtolower($mMail);
                    if (isset($seenEmails[$normalized])) {
                        $errors[] = "Teammate #{$num}: Duplicate email address ({$mMail}). Each team member must use a unique email.";
                    } else {
                        $seenEmails[$normalized] = true;
                    }
                }

                if (!in_array($mRole, $allowedRoles, true)) {
                    $errors[] = "Teammate #{$num}: Please select a valid Role.";
                }

                $teammates[] = [
                    'name'  => $mName,
                    'email' => $mMail,
                    'role'  => $mRole,
                ];
            }
        }
    }
}

$totalTeamMembers = 1 + count($teammates);
if ($totalTeamMembers > 4) {
    $errors[] = 'Total team size cannot exceed 4 members.';
}

if (!empty($errors)) {
    renderErrorPage(
        'Registration Could Not Be Processed',
        'Please review and correct the following issues before submitting again:',
        $errors,
        422
    );
}

// Generate Registration ID and Server Timestamp
$registrationId = 'HACK-2026-' . random_int(1000, 9999);
$registeredAt   = date('d M Y, g:i A') . ' IST';

// Build unified roster starting with Team Leader
$roster = [
    [
        'name'  => $leaderName,
        'role'  => 'Team Leader',
        'email' => $leaderEmail,
        'type'  => 'Leader',
    ],
];

foreach ($teammates as $member) {
    $roster[] = [
        'name'  => $member['name'],
        'role'  => $member['role'],
        'email' => $member['email'],
        'type'  => 'Member',
    ];
}

?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Official Event Pass – <?= e($registrationId) ?> | CodeSprint 2026</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/style.css">
</head>
<body>
    <div class="pass-shell">
        <article class="pass-card" aria-label="Official Hackathon Event Pass">
            <!-- Event Pass Header -->
            <header class="pass-header">
                <div class="pass-brand-block">
                    <div class="brand">
                        <div class="brand-mark" aria-hidden="true">CS</div>
                        <span class="brand-name">CodeSprint <strong>2026</strong></span>
                    </div>
                    <span class="pass-kicker">OFFICIAL HACKATHON EVENT PASS</span>
                    <h1 class="pass-title"><?= e($teamName) ?></h1>
                    <span class="event-badge">24-Hour National Hackathon</span>
                </div>

                <div class="pass-meta-right">
                    <div class="reg-id-box">
                        <span class="reg-id-label">Registration ID</span>
                        <span class="reg-id-value"><?= e($registrationId) ?></span>
                    </div>
                    <span class="status-badge status-confirmed">
                        <span class="status-dot" aria-hidden="true"></span>
                        CONFIRMED
                    </span>
                </div>
            </header>

            <!-- Event Pass Body -->
            <div class="pass-body">
                <!-- Team Information Grid -->
                <section aria-label="Team Summary">
                    <div class="pass-grid">
                        <div class="pass-detail">
                            <span class="pass-detail-label">Team Name</span>
                            <span class="pass-detail-value"><?= e($teamName) ?></span>
                        </div>

                        <div class="pass-detail">
                            <span class="pass-detail-label">College / Institution</span>
                            <span class="pass-detail-value"><?= e($collegeName) ?></span>
                        </div>

                        <div class="pass-detail">
                            <span class="pass-detail-label">Selected Hackathon Track</span>
                            <span class="pass-detail-value"><?= e($hackathonTrack) ?></span>
                        </div>

                        <div class="pass-detail">
                            <span class="pass-detail-label">Total Team Members</span>
                            <span class="pass-detail-value"><?= $totalTeamMembers ?> / 4 Members</span>
                        </div>

                        <div class="pass-detail">
                            <span class="pass-detail-label">Event Venue</span>
                            <span class="pass-detail-value">Main Auditorium, BIT College, Bangalore</span>
                        </div>

                        <div class="pass-detail">
                            <span class="pass-detail-label">Event Date &amp; Check-In</span>
                            <span class="pass-detail-value">20–21 Dec 2026 &bull; Reporting at 8:30 AM IST</span>
                        </div>

                        <div class="pass-detail pass-detail-full">
                            <span class="pass-detail-label">GitHub Repository URL</span>
                            <span class="pass-detail-value">
                                <a href="<?= e($githubUrl) ?>" target="_blank" rel="noopener noreferrer"><?= e($githubUrl) ?></a>
                            </span>
                        </div>
                    </div>
                </section>

                <!-- Project Abstract -->
                <section class="pass-section" aria-labelledby="project-overview-heading">
                    <h2 class="pass-section-title" id="project-overview-heading">PROJECT OVERVIEW</h2>
                    <div class="abstract-box">
                        <?= nl2br(e($projectAbstract)) ?>
                    </div>
                </section>

                <!-- Registered Team Roster -->
                <section class="pass-section" aria-labelledby="roster-heading">
                    <h2 class="pass-section-title" id="roster-heading">REGISTERED TEAM MEMBERS</h2>
                    <div class="table-responsive">
                        <table class="roster-table">
                            <thead>
                                <tr>
                                    <th scope="col">No.</th>
                                    <th scope="col">Name</th>
                                    <th scope="col">Role</th>
                                    <th scope="col">Email</th>
                                    <th scope="col">Member Type</th>
                                </tr>
                            </thead>
                            <tbody>
                                <?php foreach ($roster as $index => $person): ?>
                                    <?php $seq = str_pad((string) ($index + 1), 2, '0', STR_PAD_LEFT); ?>
                                    <tr>
                                        <td><?= $seq ?></td>
                                        <td><strong><?= e($person['name']) ?></strong></td>
                                        <td><?= e($person['role']) ?></td>
                                        <td class="email-cell"><?= e($person['email']) ?></td>
                                        <td>
                                            <span class="member-type-badge <?= $person['type'] === 'Leader' ? 'badge-leader' : 'badge-member' ?>">
                                                <?= e($person['type']) ?>
                                            </span>
                                        </td>
                                    </tr>
                                <?php endforeach; ?>
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>

            <!-- Event Pass Footer -->
            <footer class="pass-footer">
                <div class="pass-footer-meta">
                    <span>Registered: <strong><?= e($registeredAt) ?></strong></span>
                    <span>ID: <strong><?= e($registrationId) ?></strong></span>
                    <span>Status: <strong>CONFIRMED</strong> (Submission Received)</span>
                </div>
                <p class="pass-footer-note">Thank you for registering for CodeSprint 2026.</p>
            </footer>
        </article>

        <!-- Action Buttons -->
        <div class="pass-actions no-print">
            <a href="/register.html" class="btn btn-outline">Register Another Team</a>
            <button type="button" class="btn btn-primary" onclick="window.print()">Print / Save as PDF</button>
        </div>
    </div>
</body>
</html>
