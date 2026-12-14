(() => {
  'use strict';

  const learners = [
    { id: 'SB-01', score: 0, total: 15, note: 'Foundation review' },
    { id: 'SB-02', score: 10, total: 15, note: 'Revisit the nucleus and its role' },
    { id: 'SB-03', score: 10, total: 15, note: 'Revisit the nucleus and its role' },
    { id: 'SB-04', score: 10, total: 15, note: 'Revisit the nucleus and its role' },
    { id: 'SB-05', score: 10, total: 15, note: 'Revisit the nucleus and its role' },
    { id: 'SB-06', score: 15, total: 15, note: 'Compare plant and animal cells' },
    { id: 'SB-07', score: 15, total: 15, note: 'Compare plant and animal cells' },
    { id: 'SB-08', score: 15, total: 15, note: 'Compare plant and animal cells' },
    { id: 'SB-09', score: 15, total: 15, note: 'Compare plant and animal cells' },
    { id: 'SB-10', score: 15, total: 15, note: 'Compare plant and animal cells' },
  ];

  const sessionAssessments = [];
  const approvals = new Set();
  const sectionNames = {
    overview: 'Overview',
    learners: 'Learners',
    assessments: 'Assessments',
    pathways: 'Learning pathways',
    classroom: 'Classroom lab',
    insights: 'Insights & workflow',
    progress: 'Progress review',
  };
  const pathClass = {
    'Foundation Support': 'path-foundation',
    'Guided Practice': 'path-guided',
    'Extension Learning': 'path-extension',
  };
  const pathShort = {
    'Foundation Support': 'Foundation',
    'Guided Practice': 'Guided practice',
    'Extension Learning': 'Extension',
  };

  const curriculumSuggestions = {
    'Class 6': {
      Science: { topics: ['Diversity in the Living World', 'Materials Around Us', 'Exploring Magnets'], concepts: ['Grouping living things by shared features', 'Material properties and uses', 'Magnetic and non-magnetic materials'] },
      Mathematics: { topics: ['Patterns in Mathematics', 'Lines and Angles', 'Fractions'], concepts: ['Number and shape patterns', 'Types of angles', 'Equivalent fractions'] },
      'Computer Science': { topics: ['Digital Devices and Safety', 'Algorithms and Instructions', 'Block-Based Programming'], concepts: ['Input, process, and output', 'Sequencing and clear instructions', 'Testing and debugging a program'] },
      Hindi: { topics: ['पठन-बोध और मुख्य विचार', 'शब्द-भंडार और व्याकरण', 'अनुच्छेद लेखन'], concepts: ['मुख्य विचार और सहायक विवरण', 'संज्ञा और सर्वनाम', 'वाक्य रचना और विराम-चिह्न'] },
      English: { topics: ['Reading Comprehension', 'Vocabulary and Context Clues', 'Sentence and Paragraph Writing'], concepts: ['Main idea and supporting details', 'Word meaning from context', 'Complete sentences and paragraph order'] },
      'Social Science': { topics: ['Locating Places on Earth', 'Oceans and Continents', 'Early Human Societies'], concepts: ['Reading maps and directions', 'Continents and oceans', 'Sources and evidence about the past'] },
    },
    'Class 7': {
      Science: { topics: ['Nutrition in Plants and Animals', 'Heat and Temperature', 'Motion and Time'], concepts: ['Modes of nutrition', 'Heat transfer and temperature', 'Distance, time, and speed'] },
      Mathematics: { topics: ['Integers and Rational Numbers', 'Simple Equations', 'Lines and Angles'], concepts: ['Operations with signed numbers', 'Forming and solving equations', 'Angle relationships'] },
      'Computer Science': { topics: ['Computational Thinking', 'Scratch and Events', 'Data and Online Safety'], concepts: ['Breaking a problem into steps', 'Events, loops, and conditions', 'Personal data and safe sharing'] },
      Hindi: { topics: ['पठन-बोध और सारांश', 'काल और क्रिया', 'पत्र और अनुच्छेद लेखन'], concepts: ['पाठ से प्रमाण सहित उत्तर', 'काल और क्रिया का मेल', 'लेखन का उद्देश्य और क्रम'] },
      English: { topics: ['Reading for Inference', 'Grammar: Tenses and Verbs', 'Structured Paragraph Writing'], concepts: ['Inference from textual evidence', 'Verb forms and tense consistency', 'Topic sentences and supporting details'] },
      'Social Science': { topics: ['Environment and Natural Resources', 'Delhi Sultanate and Regional Kingdoms', 'State Government and Equality'], concepts: ['Interactions between people and environment', 'Using sources to study medieval history', 'Roles and responsibilities in government'] },
    },
    'Class 8': {
      Science: { topics: ['Cell structure and function', 'Microorganisms: Friend and Foe', 'Force and Pressure'], concepts: ['Cell parts and their functions', 'Useful and harmful microorganisms', 'Effects of force and pressure'] },
      Mathematics: { topics: ['Rational Numbers', 'Linear Equations in One Variable', 'Squares and Square Roots'], concepts: ['Properties and operations of rational numbers', 'Solving and checking linear equations', 'Squares, square roots, and estimation'] },
      'Computer Science': { topics: ['Algorithms and Flowcharts', 'Python: Variables and Decisions', 'Networks and Cyber Safety'], concepts: ['Representing a solution as steps', 'Variables, input, and conditional logic', 'Safe, responsible use of networks'] },
      Hindi: { topics: ['गद्य-पद्य पठन और भावार्थ', 'समास और वाक्य-रचना', 'औपचारिक पत्र लेखन'], concepts: ['मुख्य भाव और पाठ-साक्ष्य', 'शब्द-रचना और वाक्य-शुद्धि', 'पत्र का प्रारूप और स्पष्ट उद्देश्य'] },
      English: { topics: ['Reading Comprehension and Inference', 'Grammar: Voice and Reported Speech', 'Formal Letter Writing'], concepts: ['Inference supported by textual evidence', 'Active/passive voice and reported speech', 'Audience, purpose, and letter format'] },
      'Social Science': { topics: ['Resources and Their Development', 'The Indian Constitution and Parliament', 'The Making of the National Movement'], concepts: ['Types and sustainable use of resources', 'Rights, representation, and institutions', 'Historical evidence and timelines'] },
    },
    'Class 9': {
      Science: { topics: ['Matter in Our Surroundings', 'The Fundamental Unit of Life', 'Motion and Laws of Motion'], concepts: ['Particle model and states of matter', 'Cell organelles and their functions', 'Speed, velocity, and force'] },
      Mathematics: { topics: ['Number Systems', 'Polynomials', 'Linear Equations in Two Variables'], concepts: ['Rational and irrational numbers', 'Terms, factors, and zeroes of polynomials', 'Solutions and graphical representation'] },
      'Computer Science': { topics: ['Problem Solving with Algorithms', 'Python: Data Types and Control Flow', 'Data Representation and Networks'], concepts: ['Decomposition and algorithm design', 'Variables, types, selection, and iteration', 'How data is represented and transmitted'] },
      Hindi: { topics: ['अपठित गद्यांश और काव्य-बोध', 'उपसर्ग, प्रत्यय और समास', 'तर्कपूर्ण अनुच्छेद लेखन'], concepts: ['निष्कर्ष के लिए पाठ-साक्ष्य', 'शब्द-निर्माण और अर्थ', 'दावे, कारण, और उदाहरण'] },
      English: { topics: ['Evidence-Based Reading', 'Grammar: Modals and Clauses', 'Analytical Paragraph Writing'], concepts: ['Claims and evidence in a text', 'Modals and clause structure', 'Organizing a concise analysis'] },
      'Social Science': { topics: ['The French Revolution', 'India: Size and Location', 'Democracy and Constitutional Design'], concepts: ['Causes and consequences of revolutions', 'Map scale, location, and extent', 'Constitutional values and representation'] },
    },
    'Class 10': {
      Science: { topics: ['Chemical Reactions and Equations', 'Life Processes', 'Electricity'], concepts: ['Balancing equations and reaction types', 'Nutrition, respiration, and transport', 'Current, potential difference, and resistance'] },
      Mathematics: { topics: ['Real Numbers', 'Pair of Linear Equations in Two Variables', 'Introduction to Trigonometry'], concepts: ['Prime factorization and irrationality', 'Algebraic and graphical solutions', 'Trigonometric ratios and applications'] },
      'Computer Science': { topics: ['Python Functions and Collections', 'SQL and Relational Data', 'Networks and Cybersecurity'], concepts: ['Functions, lists, and dictionaries', 'Tables, keys, and basic queries', 'Threat awareness and safe practices'] },
      Hindi: { topics: ['काव्य और गद्य का विश्लेषण', 'वाक्य-रूपांतरण और व्याकरण', 'औपचारिक लेखन और संपादन'], concepts: ['भाव, शिल्प, और पाठ-साक्ष्य', 'वाक्य-भेद और रूपांतरण', 'उद्देश्य के अनुसार स्पष्ट लेखन'] },
      English: { topics: ['Literary Analysis and Evidence', 'Grammar: Reported Speech and Editing', 'Formal and Analytical Writing'], concepts: ['Theme, character, and textual evidence', 'Accurate reported speech and editing', 'Audience, structure, and supporting evidence'] },
      'Social Science': { topics: ['Nationalism in India', 'Resources and Development', 'Power Sharing and Federalism'], concepts: ['Historical causes and perspectives', 'Resource planning and sustainability', 'Distribution of power across institutions'] },
    },
    'Class 11': {
      Science: { topics: ['Units and Measurements', 'Structure of Atom', 'Cell: The Unit of Life'], concepts: ['Units, dimensions, and measurement uncertainty', 'Atomic models and electronic configuration', 'Cell structures and membrane-bound organelles'] },
      Mathematics: { topics: ['Sets and Functions', 'Trigonometric Functions', 'Sequences and Series'], concepts: ['Set operations and notation', 'Radians, graphs, and identities', 'Patterns, terms, and summation'] },
      'Computer Science': { topics: ['Computer Systems and Number Systems', 'Python Programming Fundamentals', 'Data Structures: Lists and Tuples'], concepts: ['Hardware, software, and data representation', 'Types, expressions, selection, and iteration', 'Sequence operations and problem solving'] },
      Hindi: { topics: ['साहित्य-पाठ का विश्लेषण', 'अभिव्यक्ति और माध्यम', 'औपचारिक लेखन और तर्क'], concepts: ['संदर्भ, भाव, और साहित्यिक दृष्टि', 'माध्यम और संप्रेषण का उद्देश्य', 'तर्क, संरचना, और साक्ष्य'] },
      English: { topics: ['Close Reading of Literary Texts', 'Writing for Purpose and Audience', 'Grammar in Context'], concepts: ['Interpretation supported by textual evidence', 'Audience, register, and organization', 'Sentence structure and grammatical choices'] },
      'Social Science': { topics: ['Indian Constitution at Work', 'Physical Geography: Landforms', 'Economic Development and Statistics'], concepts: ['Constitutional institutions and rights', 'Processes shaping landforms', 'Interpreting data and economic indicators'] },
    },
    'Class 12': {
      Science: { topics: ['Electrostatics', 'Chemical Kinetics', 'Reproduction and Genetics'], concepts: ['Electric fields and potential', 'Rate laws and factors affecting reaction rate', 'Inheritance, variation, and reproductive processes'] },
      Mathematics: { topics: ['Relations and Functions', 'Matrices and Determinants', 'Calculus: Continuity and Differentiability'], concepts: ['Types and composition of relations/functions', 'Matrix operations and determinant properties', 'Limits, continuity, and derivatives'] },
      'Computer Science': { topics: ['Python: Functions and File Handling', 'SQL and Database Concepts', 'Computer Networks and Cyber Safety'], concepts: ['Modular programming and file operations', 'Relational queries and data integrity', 'Network protocols, privacy, and security'] },
      Hindi: { topics: ['साहित्यिक पाठों की आलोचनात्मक समझ', 'माध्यम, जनसंचार और भाषा', 'सृजनात्मक और औपचारिक लेखन'], concepts: ['व्याख्या और पाठ-आधारित तर्क', 'माध्यम, भाषा, और प्रभाव', 'शैली, उद्देश्य, और संपादन'] },
      English: { topics: ['Critical Literary Interpretation', 'Article, Report, and Formal Writing', 'Integrated Reading and Evidence'], concepts: ['Theme and interpretation with evidence', 'Genre, audience, and formal register', 'Synthesis and evaluation of information'] },
      'Social Science': { topics: ['Contemporary World Politics', 'Human Geography: People and Economy', 'Macroeconomics and Development'], concepts: ['Institutions and global interdependence', 'Population, resources, and spatial patterns', 'National income and development indicators'] },
    },
  };

  const assessmentClass = document.getElementById('assessment-class');
  const assessmentSubject = document.getElementById('assessment-subject');
  const assessmentTopic = document.getElementById('assessment-topic');
  const topicSuggestions = document.getElementById('assessment-topic-suggestions');
  const conceptOptions = document.getElementById('concept-options');
  let previousTopicSuggestions = [assessmentTopic.value];

  function updateCurriculumSuggestions() {
    const suggestions = curriculumSuggestions[assessmentClass.value]?.[assessmentSubject.value];
    if (!suggestions) return;

    const currentTopic = assessmentTopic.value.trim();
    const replaceTopic = !currentTopic || previousTopicSuggestions.includes(currentTopic);
    topicSuggestions.replaceChildren(...suggestions.topics.map((topic) => {
      const option = document.createElement('option');
      option.value = topic;
      return option;
    }));
    if (replaceTopic) assessmentTopic.value = suggestions.topics[0];
    previousTopicSuggestions = suggestions.topics;

    conceptOptions.replaceChildren(...suggestions.concepts.map((concept) => {
      const label = document.createElement('label');
      label.className = 'check-option';
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.name = 'concept';
      input.value = concept;
      const text = document.createElement('span');
      text.textContent = concept;
      label.append(input, text);
      return label;
    }));
  }

  assessmentClass.addEventListener('change', updateCurriculumSuggestions);
  assessmentSubject.addEventListener('change', updateCurriculumSuggestions);
  updateCurriculumSuggestions();

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  document.getElementById('time-greeting').textContent = greeting;

  const getPathway = (score, total) => {
    const percent = score / total * 100;
    if (percent < 40) return 'Foundation Support';
    if (percent < 70) return 'Guided Practice';
    return 'Extension Learning';
  };

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);

  function setView(viewName) {
    const view = sectionNames[viewName] ? viewName : 'overview';
    document.querySelectorAll('.view').forEach((section) => {
      const active = section.id === `view-${view}`;
      section.classList.toggle('active-view', active);
      section.hidden = !active;
    });
    document.querySelectorAll('.nav-link').forEach((button) => {
      const active = button.dataset.view === view;
      button.classList.toggle('active', active);
      if (active) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    document.getElementById('breadcrumb-current').textContent = sectionNames[view];
    if (view === 'progress') renderHistory();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function avatarFor(id) {
    if (id.startsWith('SB-')) return 'SB';
    const parts = id.split(/[-\s]+/).filter(Boolean);
    return parts.map((part) => part[0]).join('').slice(0, 2).toUpperCase();
  }

  function pathBadge(pathway) {
    return `<span class="path-chip ${pathClass[pathway]}">${pathShort[pathway]}</span>`;
  }

  function renderRows(target, list, compact) {
    target.innerHTML = list.map((learner) => {
      const pathway = getPathway(learner.score, learner.total);
      const approved = approvals.has(learner.id);
      const id = escapeHtml(learner.id);
      if (compact) {
        return `<tr>
          <td><span class="learner-cell"><span class="avatar learner-avatar">${avatarFor(id)}</span><span><strong>${id}</strong><small>Science · Class 8</small></span></span></td>
          <td class="score-cell">${learner.score}<small>/${learner.total}</small></td>
          <td>${learner.score === learner.total ? 'Complete' : learner.score === 0 ? 'Needs support' : 'In progress'}</td>
          <td>${pathBadge(pathway)}</td>
          <td><button class="row-action" type="button" data-review-learner="${id}">Review →</button></td>
        </tr>`;
      }
      return `<tr>
        <td><span class="learner-cell"><span class="avatar learner-avatar">${avatarFor(id)}</span><span><strong>${id}</strong><small>Demo learner · Class 8</small></span></span></td>
        <td>Cell (कोशिका)</td>
        <td class="score-cell">${learner.score}<small>/${learner.total} · ${Math.round(learner.score / learner.total * 100)}%</small></td>
        <td>${pathBadge(pathway)}</td>
        <td class="next-step">${escapeHtml(learner.note)}</td>
        <td><span class="review-chip ${approved ? 'approved' : ''}">${approved ? 'Reviewed' : 'Pending'}</span></td>
        <td><button class="review-button ${approved ? 'is-approved' : ''}" type="button" data-approve="${id}">${approved ? '✓ Reviewed' : 'Review plan'}</button></td>
      </tr>`;
    }).join('');
  }

  function renderLearners() {
    const overviewList = learners.slice(0, 4);
    renderRows(document.getElementById('overview-learner-rows'), overviewList, true);

    const query = document.getElementById('learner-search').value.trim().toLowerCase();
    const selectedPath = document.getElementById('path-filter').value;
    const visible = learners.filter((learner) => {
      const matchesSearch = learner.id.toLowerCase().includes(query);
      const matchesPath = selectedPath === 'all' || getPathway(learner.score, learner.total) === selectedPath;
      return matchesSearch && matchesPath;
    });
    renderRows(document.getElementById('learner-rows'), visible, false);
    document.getElementById('learner-result-count').textContent = `${visible.length} ${visible.length === 1 ? 'learner' : 'learners'}`;
    document.getElementById('learner-empty').hidden = visible.length > 0;
    document.getElementById('review-count').innerHTML = `${learners.length - approvals.size}<span class="metric-unit"> pending</span>`;
  }

  function toggleApproval(id) {
    if (approvals.has(id)) approvals.delete(id);
    else approvals.add(id);
    renderLearners();
  }

  function makeLearningPlan(data) {
    const { learner, className, subject, topic, score, total, language, concepts, comparableToPrevious } = data;
    const percentage = score / total * 100;
    const pathway = getPathway(score, total);
    const topicSafe = escapeHtml(topic);
    const nameSafe = escapeHtml(learner);
    const bandContent = {
      'Foundation Support': {
        objective: `Build a clear first understanding of ${topicSafe}, one idea at a time.`,
        explanation: `Begin with a simple explanation of ${topicSafe} using a familiar everyday example. Use a labelled visual or physical model; ask the learner to point out one part and describe what it does.`,
        activity: 'Create or label a simple model together, then let the learner explain one part without looking at the notes.',
        prompts: ['What do you already notice?', 'Which part could we check first?', 'Can you explain your idea in your own words?'],
        reassessment: 'Ask the learner to identify two key ideas and explain one using a fresh example.',
      },
      'Guided Practice': {
        objective: `Strengthen and apply the key ideas in ${topicSafe}.`,
        explanation: `Briefly revisit the important ideas in ${topicSafe}, then work through one example together. Ask the learner to predict the next step before revealing a hint.`,
        activity: 'Complete a short paired application task. Compare answers, discuss one common misconception, and revise the explanation.',
        prompts: ['What evidence supports that answer?', 'How is this example like the one we practiced?', 'What would change in a different situation?'],
        reassessment: 'Use three short application questions, including one new example that tests transfer of learning.',
      },
      'Extension Learning': {
        objective: `Apply ${topicSafe} in a new situation and justify the choices made.`,
        explanation: `Use the learner’s current understanding of ${topicSafe} as a starting point for an open-ended investigation. Encourage prediction, testing, and evidence-based revision.`,
        activity: 'Design a small project or model around a real-world question. Ask the learner to record the first idea, a test, and one improvement.',
        prompts: ['What happens if one condition changes?', 'How could you test that claim?', 'Which evidence would change your conclusion?'],
        reassessment: 'Invite the learner to present a solution, explain the reasoning, and respond to one challenge question.',
      },
    }[pathway];
    const subjectActivities = {
      Mathematics: 'Represent the idea with a sketch or objects, solve one worked example together, then use it to answer a short real-world problem.',
      Science: 'Observe a diagram, model, or familiar object. Make a prediction, test it with a partner, and update the explanation using what you noticed.',
      'Computer Science': 'Plan the steps on paper first. Use one shared device if available to test a small spreadsheet, coding, or robotics idea, then improve it.',
      Hindi: 'Collect key words from the topic, discuss their meaning, then write or explain a short response in the learner’s own words.',
      English: 'Build a short vocabulary list, read a brief example, then explain the topic in a paragraph or a spoken summary.',
      'Social Science': 'Use a map, timeline, image, or case study. Find one cause-and-effect connection and support it with evidence.',
    };
    const subjectReassessment = {
      Mathematics: 'Ask the learner to solve one new problem and explain why each step makes sense.',
      Science: 'Ask the learner to make a prediction, describe what the evidence shows, and explain one conclusion.',
      'Computer Science': 'Ask the learner to explain the steps in a small solution, test it, and identify one improvement.',
      Hindi: 'Ask the learner to explain the key idea and use two important words in a fresh sentence.',
      English: 'Ask the learner to summarize the key idea and support it with one example from the lesson.',
      'Social Science': 'Ask the learner to explain one cause-and-effect link and point to the evidence used.',
    };
    if (subjectActivities[subject]) {
      bandContent.activity = subjectActivities[subject];
      bandContent.reassessment = subjectReassessment[subject];
    }
    const cellTopic = subject === 'Science' && /cell|कोशिका/i.test(topic);
    if (cellTopic && pathway === 'Foundation Support') {
      bandContent.explanation = 'A cell is the basic structural and functional unit of living things. Robert Hooke observed cells in cork in 1665. Use a labelled diagram to find the nucleus, which helps control the cell’s activities.';
      bandContent.activity = 'Label a simple cell picture. Find the nucleus, then explain one way it helps the cell coordinate its activities.';
      bandContent.reassessment = 'Ask the learner to identify the nucleus on a new diagram and explain its role in one sentence.';
    } else if (cellTopic && pathway === 'Guided Practice') {
      bandContent.explanation = 'Revisit why the nucleus is described as the cell’s control centre. Compare its role with the cell membrane, which controls what enters and leaves the cell.';
      bandContent.activity = 'Make a two-column comparison of the nucleus and cell membrane. Sketch both in a model, then explain how their jobs differ.';
      bandContent.reassessment = 'Ask three short questions about the nucleus, the cell membrane, and how their functions differ.';
    } else if (cellTopic && pathway === 'Extension Learning') {
      bandContent.explanation = 'Use your understanding of cell structures to investigate how plant and animal cells are alike and different.';
      bandContent.activity = 'Create a labelled plant-versus-animal cell comparison. Identify at least three differences and explain how one structure supports its function.';
      bandContent.reassessment = 'Ask the learner to present the comparison, justify one difference, and answer a new question about cell structures.';
    }
    const conceptList = concepts.length
      ? `<ul>${concepts.map((concept) => `<li>${escapeHtml(concept)}</li>`).join('')}</ul>`
      : '<p>No question-level gaps selected. Teacher diagnosis is needed before targeting a misconception.</p>';
    const languageNote = language === 'Hindi'
      ? 'निर्देश सरल हिंदी में दें और परिचित उदाहरणों का उपयोग करें। Learners can explain their thinking in their own words.'
      : language === 'Bilingual'
        ? 'Offer key terms in Hindi and English — “पहले सोचें, फिर जाँचें” (think first, then verify) — and let the learner explain in either language.'
        : 'Give instructions in clear, student-friendly English.';

    return {
      learner, className, subject, topic, score, total, percentage, pathway, concepts, comparableToPrevious,
      html: `<div class="plan-heading">
        <div><span class="eyebrow">TEACHER-REVIEWED DEMO PLAN</span><h2>${nameSafe} · ${topicSafe}</h2><p>${escapeHtml(className)} · ${escapeHtml(subject)} · ${pathway}</p></div>
        <div class="plan-score"><strong>${percentage.toFixed(1)}%</strong><span>${score} of ${total} marks</span></div>
      </div>
      <div class="plan-content-grid">
        <article class="plan-block"><h3>Learning objective</h3><p>${bandContent.objective}</p></article>
        <article class="plan-block"><h3>Personalized explanation</h3><p>${bandContent.explanation}</p></article>
        <article class="plan-block"><h3>Experiential activity</h3><p>${bandContent.activity}</p></article>
        <article class="plan-block"><h3>Verified learning gaps</h3>${conceptList}</article>
        <article class="plan-block"><h3>Coach with questions</h3><ul>${bandContent.prompts.map((prompt) => `<li>${prompt}</li>`).join('')}</ul></article>
        <article class="plan-block"><h3>Reassessment</h3><p>${bandContent.reassessment}</p></article>
        <article class="plan-block plan-wide"><h3>Language & access</h3><p>${languageNote} If devices are limited, use a printed diagram, paper task cards, and group discussion instead.</p></article>
      </div>
      <div class="plan-approval"><p><strong>Teacher review is required</strong>This plan is a draft suggestion. Verify accuracy and fit before sharing with a learner.</p><button class="button button-secondary approval-button" id="approve-generated-plan" type="button">Approve plan</button></div>`,
    };
  }

  function renderHistory() {
    const target = document.getElementById('history-rows');
    const list = [...sessionAssessments].reverse();
    document.getElementById('history-empty').hidden = list.length > 0;
    document.getElementById('history-table-wrap').hidden = list.length === 0;
    document.getElementById('session-attempts').innerHTML = `<span>${list.length}</span><strong>practice assessment${list.length === 1 ? '' : 's'}</strong>`;
    target.innerHTML = list.map((item, index) => {
      const prior = list.slice(index + 1).find((candidate) => candidate.learner.toLowerCase() === item.learner.toLowerCase()
        && candidate.topic.toLowerCase() === item.topic.toLowerCase()
        && candidate.className === item.className
        && candidate.subject === item.subject
        && candidate.total === item.total);
      let comparison = 'No comparable prior result';
      if (prior) {
        if (item.comparableToPrevious) {
          const change = item.percentage - prior.percentage;
          comparison = `${change > 0 ? '+' : ''}${change.toFixed(1)} percentage points`;
        } else {
          comparison = 'Comparison not confirmed';
        }
      }
      return `<tr><td>${escapeHtml(item.learner)}</td><td>${escapeHtml(item.topic)}</td><td class="score-cell">${item.score}<small>/${item.total} · ${item.percentage.toFixed(1)}%</small></td><td>${pathBadge(item.pathway)}</td><td>${comparison}</td></tr>`;
    }).join('');
  }

  function exportCsv() {
    const rows = [
      ['Synthetic learner ID', 'Topic', 'Score', 'Maximum marks', 'Percentage', 'Learning pathway'],
      ...learners.map((learner) => [learner.id, 'Cell (Koshika)', learner.score, learner.total, (learner.score / learner.total * 100).toFixed(1), getPathway(learner.score, learner.total)]),
    ];
    const csv = rows.map((row) => row.map((field) => `"${String(field).replace(/"/g, '""')}"`).join(',')).join('\r\n');
    downloadFile('skillbridge-demo-cohort.csv', csv, 'text/csv;charset=utf-8');
  }

  function downloadFile(filename, content, type) {
    const url = URL.createObjectURL(new Blob([content], { type }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  document.querySelectorAll('[data-view]').forEach((button) => {
    button.addEventListener('click', () => setView(button.dataset.view));
  });
  document.querySelectorAll('[data-open-view]').forEach((button) => {
    button.addEventListener('click', () => setView(button.dataset.openView));
  });
  document.getElementById('learner-search').addEventListener('input', renderLearners);
  document.getElementById('path-filter').addEventListener('change', renderLearners);
  document.getElementById('export-learners').addEventListener('click', exportCsv);

  document.addEventListener('click', (event) => {
    const approveButton = event.target.closest('[data-approve]');
    if (approveButton) toggleApproval(approveButton.dataset.approve);
    const reviewButton = event.target.closest('[data-review-learner]');
    if (reviewButton) {
      document.getElementById('assessment-learner').value = reviewButton.dataset.reviewLearner;
      setView('assessments');
    }
  });

  document.getElementById('assessment-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const score = Number(document.getElementById('assessment-marks').value);
    const total = Number(document.getElementById('assessment-total').value);
    const marksInput = document.getElementById('assessment-marks');
    const totalInput = document.getElementById('assessment-total');
    if (!Number.isFinite(score) || !Number.isFinite(total) || total <= 0 || score < 0 || score > total || total > 100000) {
      marksInput.setCustomValidity('Enter marks between zero and the maximum score (up to 100,000).');
      totalInput.setCustomValidity('Maximum marks must be greater than zero and no more than 100,000.');
      form.reportValidity();
      marksInput.setCustomValidity('');
      totalInput.setCustomValidity('');
      return;
    }

    const learner = document.getElementById('assessment-learner').value.trim().slice(0, 40) || 'Anonymous learner';
    const data = {
      learner,
      className: document.getElementById('assessment-class').value,
      subject: document.getElementById('assessment-subject').value,
      topic: document.getElementById('assessment-topic').value.trim() || 'Teacher-selected topic',
      score,
      total,
      comparableToPrevious: document.getElementById('assessment-comparable').checked,
      language: document.getElementById('assessment-language').value,
      concepts: [...form.querySelectorAll('input[name="concept"]:checked')].map((input) => input.value),
    };
    const plan = makeLearningPlan(data);
    sessionAssessments.push(plan);
    const output = document.getElementById('generated-plan');
    output.innerHTML = plan.html;
    output.hidden = false;
    output.scrollIntoView({ behavior: 'smooth', block: 'start' });
    renderHistory();
    document.getElementById('approve-generated-plan').addEventListener('click', (eventClick) => {
      const button = eventClick.currentTarget;
      button.textContent = '✓ Approved for demo';
      button.disabled = true;
      button.classList.add('is-approved');
    }, { once: true });
  });

  document.getElementById('overview-learner-rows').addEventListener('click', (event) => {
    const button = event.target.closest('[data-review-learner]');
    if (!button) return;
    document.getElementById('assessment-learner').value = button.dataset.reviewLearner;
    setView('assessments');
  });

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-stage]');
    if (!button) return;
    const wasPressed = button.getAttribute('aria-pressed') === 'true';
    button.setAttribute('aria-pressed', String(!wasPressed));
    button.textContent = wasPressed ? 'Mark complete' : '✓ Complete';
    const completed = document.querySelectorAll('.stage-check[aria-pressed="true"]').length;
    document.getElementById('lesson-progress-copy').textContent = `${completed} of 3 stages ready`;
    document.getElementById('lesson-progress-bar').style.width = `${completed / 3 * 100}%`;
  });

  const aboutDialog = document.getElementById('about-dialog');
  document.getElementById('help-button').addEventListener('click', () => aboutDialog.showModal());
  document.getElementById('close-help').addEventListener('click', () => aboutDialog.close());
  document.getElementById('close-help-button').addEventListener('click', () => aboutDialog.close());

  renderLearners();
})();
