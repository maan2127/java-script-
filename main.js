// MASTER JAVASCRIPT FILE - Dhammaan Project-ka
document.addEventListener('DOMContentLoaded', function() {

    // 1. CREATE STYLES WITH JAVASCRIPT

    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Arial', sans-serif; }
        body { background-color: #f5f5f5; min-height: 100vh; color: #333; }
        .nav-container {
            background-color: #2c3e50;
            padding: 15px 20px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.2);
            position: fixed;
            width: 100%;
            top: 0;
            z-index: 1000;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .main-content { margin-top: 90px; padding: 20px; max-width: 1200px; margin-left: auto; margin-right: auto; }
        .content-section { display: none; }
        .content-section.active { display: block; }
        @media (max-width: 768px) { 
            .desktop-nav { display: none !important; } 
            .hamburger-btn { margin-left: auto; } 
            .hamburger-menu { left: 10px; right: 10px; width: auto; }
            .home-boxes { flex-direction: column; align-items: center; }
            .home-box { width: 100%; max-width: 400px; }
            .info-row { flex-direction: column; }
            .info-label { width: 100%; margin-bottom: 5px; }
        }
    `;
    document.head.appendChild(styleSheet);

    // ===========================================
    // 2. CREATE NAVIGATION WITH JAVASCRIPT STYLING
    // ===========================================
    const navContainer = document.createElement('div');
    navContainer.className = 'nav-container';
    
    // Logo Section
    const logoSection = document.createElement('div');
    logoSection.style.display = 'flex';
    logoSection.style.alignItems = 'center';
    logoSection.style.gap = '15px';
    
    // Hamburger Button
    const hamburgerBtn = document.createElement('button');
    hamburgerBtn.id = 'hamburgerBtn';
    hamburgerBtn.className = 'hamburger-btn';
    hamburgerBtn.textContent = '☰';
    hamburgerBtn.style.background = 'rgba(255, 255, 255, 0.1)';
    hamburgerBtn.style.border = 'none';
    hamburgerBtn.style.color = 'white';
    hamburgerBtn.style.fontSize = '24px';
    hamburgerBtn.style.cursor = 'pointer';
    hamburgerBtn.style.padding = '8px 12px';
    hamburgerBtn.style.borderRadius = '5px';
    hamburgerBtn.style.transition = 'background-color 0.3s';
    hamburgerBtn.style.marginRight = '10px';
    
    // Logo
    const logo = document.createElement('div');
    logo.className = 'logo';
    logo.textContent = 'Project Java Script';
    logo.style.color = 'white';
    logo.style.fontSize = '24px';
    logo.style.fontWeight = 'bold';
    logo.style.letterSpacing = '1px';
    
    logoSection.appendChild(hamburgerBtn);
    logoSection.appendChild(logo);
    
    // Desktop Navigation
    const desktopNav = document.createElement('div');
    desktopNav.className = 'desktop-nav';
    desktopNav.style.display = 'flex';
    desktopNav.style.gap = '15px';
    desktopNav.style.marginLeft = '20px';
    
    // Navigation Items - FIXED: Use correct IDs
    const navItems = [
        { text: 'HOME', id: 'home' },
        { text: 'ABOUT US', id: 'about' },
        { text: 'SERVICE', id: 'service' },
        { text: 'CONTACT US', id: 'contact' }
    ];
    
    navItems.forEach((item, index) => {
        const navBox = document.createElement('button');
        navBox.className = 'nav-box';
        navBox.dataset.section = item.id; // Use 'about' not 'aboutus'
        navBox.textContent = item.text;
        navBox.style.background = index === 0 ? 
            'linear-gradient(135deg, #e74c3c, #c0392b)' : 
            'linear-gradient(135deg, #3498db, #2980b9)';
        navBox.style.color = 'white';
        navBox.style.padding = '10px 20px';
        navBox.style.borderRadius = '5px';
        navBox.style.cursor = 'pointer';
        navBox.style.fontWeight = 'bold';
        navBox.style.textAlign = 'center';
        navBox.style.minWidth = '120px';
        navBox.style.boxShadow = '0 3px 6px rgba(52, 152, 219, 0.3)';
        navBox.style.transition = 'all 0.3s ease';
        navBox.style.border = 'none';
        navBox.style.fontSize = '14px';
        navBox.style.display = 'block';
        
        desktopNav.appendChild(navBox);
    });
    
    // Hamburger Menu
    const hamburgerMenu = document.createElement('div');
    hamburgerMenu.id = 'hamburgerMenu';
    hamburgerMenu.className = 'hamburger-menu';
    hamburgerMenu.style.display = 'none';
    hamburgerMenu.style.position = 'fixed';
    hamburgerMenu.style.top = '70px';
    hamburgerMenu.style.left = '20px';
    hamburgerMenu.style.backgroundColor = 'white';
    hamburgerMenu.style.borderRadius = '10px';
    hamburgerMenu.style.boxShadow = '0 5px 20px rgba(0,0,0,0.3)';
    hamburgerMenu.style.width = '250px';
    hamburgerMenu.style.zIndex = '1001';
    hamburgerMenu.style.overflow = 'hidden';
    
    navItems.forEach((item, index) => {
        const hamburgerItem = document.createElement('div');
        hamburgerItem.className = 'hamburger-item';
        hamburgerItem.dataset.section = item.id; // Use 'about' not 'aboutus'
        hamburgerItem.textContent = item.text;
        hamburgerItem.style.padding = '15px 20px';
        hamburgerItem.style.borderBottom = '1px solid #eee';
        hamburgerItem.style.cursor = 'pointer';
        hamburgerItem.style.color = index === 0 ? 'white' : '#2c3e50';
        hamburgerItem.style.fontWeight = 'bold';
        hamburgerItem.style.transition = 'background-color 0.3s';
        hamburgerItem.style.backgroundColor = index === 0 ? '#3498db' : 'transparent';
        hamburgerItem.style.display = 'block';
        
        hamburgerMenu.appendChild(hamburgerItem);
    });
    
    navContainer.appendChild(logoSection);
    navContainer.appendChild(desktopNav);
    navContainer.appendChild(hamburgerMenu);
    document.body.appendChild(navContainer);
    
    // ===========================================
    // 3. CREATE MAIN CONTENT AREA
    // ===========================================
    const mainContent = document.createElement('div');
    mainContent.className = 'main-content';
    mainContent.style.marginTop = '90px';
    mainContent.style.padding = '20px';
    mainContent.style.maxWidth = '1200px';
    mainContent.style.marginLeft = 'auto';
    mainContent.style.marginRight = 'auto';
    
    // ===========================================
    // 4. HOME SECTION (ID: home)
    // ===========================================
    const homeSection = document.createElement('section');
    homeSection.id = 'home';
    homeSection.className = 'content-section active';
    homeSection.style.display = 'block';
    
    const welcomeContainer = document.createElement('div');
    welcomeContainer.style.textAlign = 'center';
    welcomeContainer.style.marginBottom = '40px';
    
    const welcomeTitle = document.createElement('h1');
    welcomeTitle.className = 'welcome-title';
    welcomeTitle.textContent = 'Welcome to Home Page';
    welcomeTitle.style.fontSize = '36px';
    welcomeTitle.style.color = '#2c3e50';
    welcomeTitle.style.marginBottom = '20px';
    
    const welcomeSubtitle = document.createElement('p');
    welcomeSubtitle.className = 'welcome-subtitle';
    welcomeSubtitle.textContent = 'Kuso-Dhawow Project Java-Script';
    welcomeSubtitle.style.fontSize = '18px';
    welcomeSubtitle.style.color = '#7f8c8d';
    welcomeSubtitle.style.marginBottom = '30px';
    
    welcomeContainer.appendChild(welcomeTitle);
    welcomeContainer.appendChild(welcomeSubtitle);
    
    // Home Boxes
    const homeBoxes = document.createElement('div');
    homeBoxes.className = 'home-boxes';
    homeBoxes.style.display = 'flex';
    homeBoxes.style.justifyContent = 'center';
    homeBoxes.style.gap = '30px';
    homeBoxes.style.flexWrap = 'wrap';
    homeBoxes.style.marginTop = '30px';
    
    const boxData = [
        { title: 'Item One', content: 'About Waxad Ugu Tagi Doonta Information Ka projectga.' },
        { title: 'Item Two', content: 'Service Waxad Ugu Tagi Doonta Examples Ku Saabsan objectga.' },
        { title: 'Item Three', content: 'Contactguna wa wixi information kaaga ah so Dhawow' }
    ];
    
    boxData.forEach((box) => {
        const homeBox = document.createElement('div');
        homeBox.className = 'home-box';
        homeBox.style.backgroundColor = 'white';
        homeBox.style.padding = '25px';
        homeBox.style.borderRadius = '10px';
        homeBox.style.boxShadow = '0 5px 15px rgba(0,0,0,0.08)';
        homeBox.style.width = '300px';
        homeBox.style.borderTop = '5px solid #3498db';
        homeBox.style.transition = 'transform 0.3s ease';
        homeBox.style.display = 'block';
        
        const boxTitle = document.createElement('h3');
        boxTitle.textContent = box.title;
        boxTitle.style.color = '#2c3e50';
        boxTitle.style.marginBottom = '15px';
        boxTitle.style.fontSize = '20px';
        
        const boxContent = document.createElement('p');
        boxContent.textContent = box.content;
        boxContent.style.color = '#555';
        boxContent.style.lineHeight = '1.6';
        
        homeBox.appendChild(boxTitle);
        homeBox.appendChild(boxContent);
        homeBoxes.appendChild(homeBox);
    });
    
    homeSection.appendChild(welcomeContainer);
    homeSection.appendChild(homeBoxes);
    mainContent.appendChild(homeSection);
    
    // ===========================================
    // 5. ABOUT SECTION (ID: about)
    // ===========================================
    const aboutSection = document.createElement('section');
    aboutSection.id = 'about'; // This must match data-section="about"
    aboutSection.className = 'content-section';
    aboutSection.style.display = 'none';
    
    const aboutContent = document.createElement('div');
    aboutContent.className = 'about-content';
    aboutContent.style.backgroundColor = 'white';
    aboutContent.style.padding = '30px';
    aboutContent.style.borderRadius = '10px';
    aboutContent.style.boxShadow = '0 5px 15px rgba(0,0,0,0.08)';
    aboutContent.style.display = 'block';
    aboutContent.style.width = '100%';
    
    const aboutTitle = document.createElement('h2');
    aboutTitle.className = 'form-title';
    aboutTitle.textContent = 'About Us';
    aboutTitle.style.color = '#2c3e50';
    aboutTitle.style.marginBottom = '25px';
    aboutTitle.style.textAlign = 'center';
    aboutTitle.style.fontSize = '24px';
    aboutTitle.style.display = 'block';
    
    const studentCard = document.createElement('div');
    studentCard.className = 'student-card';
    studentCard.style.background = 'linear-gradient(135deg, #f8f9fa, #e9ecef)';
    studentCard.style.padding = '25px';
    studentCard.style.borderRadius = '8px';
    studentCard.style.marginBottom = '30px';
    studentCard.style.borderLeft = '5px solid #2ecc71';
    studentCard.style.display = 'block';
    studentCard.style.width = '100%';
    
    const studentTitle = document.createElement('h3');
    studentTitle.textContent = 'Student Information';
    studentTitle.style.color = '#2c3e50';
    studentTitle.style.marginBottom = '20px';
    studentTitle.style.fontSize = '24px';
    studentTitle.style.display = 'block';
    
    studentCard.appendChild(studentTitle);
    
    const studentInfo = [
        { label: 'Name:', value: 'Abdirahman Mohamed Hassan' },
        { label: 'ID Number:', value: 'C6240124' },
        { label: 'Lecture Teacher:', value: 'Jamiila' },
        { label: 'University:', value: 'Jamhuriya University of Science and Technology' },
        { label: 'Subject Name:', value: 'Java-Script' }
    ];
    
    studentInfo.forEach(info => {
        const infoRow = document.createElement('div');
        infoRow.className = 'info-row';
        infoRow.style.display = 'flex';
        infoRow.style.marginBottom = '10px';
        infoRow.style.paddingBottom = '10px';
        infoRow.style.borderBottom = '1px dashed #ddd';
        infoRow.style.width = '100%';
        
        const infoLabel = document.createElement('div');
        infoLabel.className = 'info-label';
        infoLabel.textContent = info.label;
        infoLabel.style.fontWeight = 'bold';
        infoLabel.style.width = '200px';
        infoLabel.style.color = '#34495e';
        infoLabel.style.display = 'block';
        
        const infoValue = document.createElement('div');
        infoValue.className = 'info-value';
        infoValue.textContent = info.value;
        infoValue.style.color = '#2c3e50';
        infoValue.style.display = 'block';
        infoValue.style.flex = '1';
        
        infoRow.appendChild(infoLabel);
        infoRow.appendChild(infoValue);
        studentCard.appendChild(infoRow);
    });
    
    const projectDesc = document.createElement('div');
    projectDesc.style.backgroundColor = '#f8f9fa';
    projectDesc.style.padding = '20px';
    projectDesc.style.borderRadius = '8px';
    projectDesc.style.marginTop = '20px';
    projectDesc.style.display = 'block';
    projectDesc.style.width = '100%';
    
    const projectTitle = document.createElement('h3');
    projectTitle.textContent = 'Project Description';
    projectTitle.style.color = '#2c3e50';
    projectTitle.style.marginBottom = '15px';
    projectTitle.style.display = 'block';
    
    const projectText = document.createElement('p');
    projectText.textContent = 'This project demonstrates various JavaScript programming concepts including object manipulation, JSON handling, DOM operations, and form validation. It serves as a practical implementation of JavaScript skills learned in the course.';
    projectText.style.color = '#555';
    projectText.style.lineHeight = '1.6';
    projectText.style.display = 'block';
    
    projectDesc.appendChild(projectTitle);
    projectDesc.appendChild(projectText);
    
    aboutContent.appendChild(aboutTitle);
    aboutContent.appendChild(studentCard);
    aboutContent.appendChild(projectDesc);
    aboutSection.appendChild(aboutContent);
    mainContent.appendChild(aboutSection);
    
    // ===========================================
    // 6. SERVICE SECTION (ID: service)
    // ===========================================
    const serviceSection = document.createElement('section');
    serviceSection.id = 'service';
    serviceSection.className = 'content-section';
    serviceSection.style.display = 'none';
    
    const serviceContent = document.createElement('div');
    serviceContent.className = 'service-content';
    serviceContent.style.backgroundColor = 'white';
    serviceContent.style.padding = '30px';
    serviceContent.style.borderRadius = '10px';
    serviceContent.style.boxShadow = '0 5px 15px rgba(0,0,0,0.08)';
    serviceContent.style.display = 'block';
    serviceContent.style.width = '100%';
    
    const serviceTitle = document.createElement('h2');
    serviceTitle.className = 'form-title';
    serviceTitle.textContent = 'JavaScript Code Examples';
    serviceTitle.style.color = '#2c3e50';
    serviceTitle.style.marginBottom = '25px';
    serviceTitle.style.textAlign = 'center';
    serviceTitle.style.fontSize = '24px';
    serviceTitle.style.display = 'block';
    
    // Chapter Buttons Container
    const chapterButtons = document.createElement('div');
    chapterButtons.id = 'chapterButtons';
    chapterButtons.style.display = 'flex';
    chapterButtons.style.justifyContent = 'center';
    chapterButtons.style.gap = '15px';
    chapterButtons.style.marginBottom = '20px';
    chapterButtons.style.flexWrap = 'wrap';
    chapterButtons.style.width = '100%';
    
    // Chapter 7 Button
    const chapter7Btn = document.createElement('button');
    chapter7Btn.id = 'chapter7Btn';
    chapter7Btn.textContent = 'CHAPTER 7';
    chapter7Btn.style.background = 'linear-gradient(135deg, #3498db, #2980b9)';
    chapter7Btn.style.color = 'white';
    chapter7Btn.style.border = 'none';
    chapter7Btn.style.padding = '10px 20px';
    chapter7Btn.style.borderRadius = '5px';
    chapter7Btn.style.cursor = 'pointer';
    chapter7Btn.style.fontWeight = 'bold';
    chapter7Btn.style.minWidth = '150px';
    chapter7Btn.style.boxShadow = '0 3px 6px rgba(52, 152, 219, 0.3)';
    chapter7Btn.style.transition = 'all 0.3s ease';
    chapter7Btn.style.fontSize = '14px';
    chapter7Btn.style.display = 'inline-block';
    
    // Chapter 8 Button
    const chapter8Btn = document.createElement('button');
    chapter8Btn.id = 'chapter8Btn';
    chapter8Btn.textContent = 'CHAPTER 8';
    chapter8Btn.style.background = 'linear-gradient(135deg, #2ecc71, #27ae60)';
    chapter8Btn.style.color = 'white';
    chapter8Btn.style.border = 'none';
    chapter8Btn.style.padding = '10px 20px';
    chapter8Btn.style.borderRadius = '5px';
    chapter8Btn.style.cursor = 'pointer';
    chapter8Btn.style.fontWeight = 'bold';
    chapter8Btn.style.minWidth = '150px';
    chapter8Btn.style.boxShadow = '0 3px 6px rgba(46, 204, 113, 0.3)';
    chapter8Btn.style.transition = 'all 0.3s ease';
    chapter8Btn.style.fontSize = '14px';
    chapter8Btn.style.display = 'inline-block';
    
    // Chapter 9 Button
    const chapter9Btn = document.createElement('button');
    chapter9Btn.id = 'chapter9Btn';
    chapter9Btn.textContent = 'CHAPTER 9';
    chapter9Btn.style.background = 'linear-gradient(135deg, #9b59b6, #8e44ad)';
    chapter9Btn.style.color = 'white';
    chapter9Btn.style.border = 'none';
    chapter9Btn.style.padding = '10px 20px';
    chapter9Btn.style.borderRadius = '5px';
    chapter9Btn.style.cursor = 'pointer';
    chapter9Btn.style.fontWeight = 'bold';
    chapter9Btn.style.minWidth = '150px';
    chapter9Btn.style.boxShadow = '0 3px 6px rgba(155, 89, 182, 0.3)';
    chapter9Btn.style.transition = 'all 0.3s ease';
    chapter9Btn.style.fontSize = '14px';
    chapter9Btn.style.display = 'inline-block';
    
    chapterButtons.appendChild(chapter7Btn);
    chapterButtons.appendChild(chapter8Btn);
    chapterButtons.appendChild(chapter9Btn);
    
    // Action Buttons Container
    const actionButtons = document.createElement('div');
    actionButtons.id = 'actionButtons';
    actionButtons.style.display = 'none';
    actionButtons.style.justifyContent = 'center';
    actionButtons.style.gap = '15px';
    actionButtons.style.marginBottom = '20px';
    actionButtons.style.flexWrap = 'wrap';
    actionButtons.style.width = '100%';
    
    // Remove Button
    const removeBtn = document.createElement('button');
    removeBtn.id = 'removeBtn';
    removeBtn.textContent = 'REMOVE';
    removeBtn.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
    removeBtn.style.color = 'white';
    removeBtn.style.border = 'none';
    removeBtn.style.padding = '10px 20px';
    removeBtn.style.borderRadius = '5px';
    removeBtn.style.cursor = 'pointer';
    removeBtn.style.fontWeight = 'bold';
    removeBtn.style.minWidth = '120px';
    removeBtn.style.boxShadow = '0 3px 6px rgba(231, 76, 60, 0.3)';
    removeBtn.style.transition = 'all 0.3s ease';
    removeBtn.style.fontSize = '14px';
    removeBtn.style.display = 'inline-block';
    
    // Add Button
    const addBtn = document.createElement('button');
    addBtn.id = 'addBtn';
    addBtn.textContent = 'ADD';
    addBtn.style.background = 'linear-gradient(135deg, #2ecc71, #27ae60)';
    addBtn.style.color = 'white';
    addBtn.style.border = 'none';
    addBtn.style.padding = '10px 20px';
    addBtn.style.borderRadius = '5px';
    addBtn.style.cursor = 'pointer';
    addBtn.style.fontWeight = 'bold';
    addBtn.style.minWidth = '120px';
    addBtn.style.boxShadow = '0 3px 6px rgba(46, 204, 113, 0.3)';
    addBtn.style.transition = 'all 0.3s ease';
    addBtn.style.fontSize = '14px';
    addBtn.style.display = 'inline-block';
    
    // Back Button
    const backBtn = document.createElement('button');
    backBtn.id = 'backBtn';
    backBtn.textContent = 'BACK';
    backBtn.style.background = 'linear-gradient(135deg, #f39c12, #e67e22)';
    backBtn.style.color = 'white';
    backBtn.style.border = 'none';
    backBtn.style.padding = '10px 20px';
    backBtn.style.borderRadius = '5px';
    backBtn.style.cursor = 'pointer';
    backBtn.style.fontWeight = 'bold';
    backBtn.style.minWidth = '120px';
    backBtn.style.boxShadow = '0 3px 6px rgba(243, 156, 18, 0.3)';
    backBtn.style.transition = 'all 0.3s ease';
    backBtn.style.fontSize = '14px';
    backBtn.style.display = 'inline-block';
    
    actionButtons.appendChild(removeBtn);
    actionButtons.appendChild(addBtn);
    actionButtons.appendChild(backBtn);
    
    // Code Display Area
    const codeDisplay = document.createElement('div');
    codeDisplay.id = 'code-output';
    codeDisplay.className = 'code-display';
    codeDisplay.style.backgroundColor = '#2c3e50';
    codeDisplay.style.color = '#ecf0f1';
    codeDisplay.style.padding = '20px';
    codeDisplay.style.borderRadius = '8px';
    codeDisplay.style.fontFamily = "'Courier New', monospace";
    codeDisplay.style.overflowX = 'auto';
    codeDisplay.style.marginTop = '20px';
    codeDisplay.style.border = '1px solid #34495e';
    codeDisplay.style.minHeight = '300px';
    codeDisplay.style.display = 'block';
    codeDisplay.style.width = '100%';
    codeDisplay.innerHTML = '<div style="text-align: center; padding: 50px; color: #95a5a6;">Select a chapter to view code examples</div>';
    
    serviceContent.appendChild(serviceTitle);
    serviceContent.appendChild(chapterButtons);
    serviceContent.appendChild(actionButtons);
    serviceContent.appendChild(codeDisplay);
    serviceSection.appendChild(serviceContent);
    mainContent.appendChild(serviceSection);
    
    // ===========================================
    // 7. CONTACT SECTION (ID: contact)
    // ===========================================
    const contactSection = document.createElement('section');
    contactSection.id = 'contact';
    contactSection.className = 'content-section';
    contactSection.style.display = 'none';
    
    const contactContainer = document.createElement('div');
    contactContainer.className = 'contact-container';
    contactContainer.style.backgroundColor = 'white';
    contactContainer.style.padding = '30px';
    contactContainer.style.borderRadius = '10px';
    contactContainer.style.boxShadow = '0 5px 15px rgba(0,0,0,0.08)';
    contactContainer.style.maxWidth = '600px';
    contactContainer.style.margin = '0 auto';
    contactContainer.style.display = 'block';
    contactContainer.style.width = '100%';
    
    const contactTitle = document.createElement('h2');
    contactTitle.className = 'form-title';
    contactTitle.textContent = 'Contact Us';
    contactTitle.style.color = '#2c3e50';
    contactTitle.style.marginBottom = '25px';
    contactTitle.style.textAlign = 'center';
    contactTitle.style.fontSize = '24px';
    contactTitle.style.display = 'block';
    
    const contactForm = document.createElement('form');
    contactForm.id = 'contactForm';
    contactForm.style.display = 'block';
    contactForm.style.width = '100%';
    
    const formFields = [
        { id: 'fullName', label: 'Full Name', type: 'text', placeholder: 'Enter your full name', errorId: 'nameError' },
        { id: 'email', label: 'Email Address', type: 'email', placeholder: 'Enter your email', errorId: 'emailError' },
        { id: 'message', label: 'Your Message', type: 'textarea', placeholder: 'Type your message here', errorId: 'messageError' }
    ];
    
    formFields.forEach(field => {
        const formGroup = document.createElement('div');
        formGroup.className = 'form-group';
        formGroup.style.marginBottom = '20px';
        formGroup.style.display = 'block';
        formGroup.style.width = '100%';
        
        const label = document.createElement('label');
        label.className = 'form-label';
        label.htmlFor = field.id;
        label.textContent = field.label;
        label.style.display = 'block';
        label.style.marginBottom = '8px';
        label.style.color = '#2c3e50';
        label.style.fontWeight = 'bold';
        label.style.width = '100%';
        
        let input;
        if (field.type === 'textarea') {
            input = document.createElement('textarea');
            input.className = 'form-input form-textarea';
            input.style.height = '150px';
            input.style.resize = 'vertical';
            input.style.display = 'block';
        } else {
            input = document.createElement('input');
            input.type = field.type;
            input.className = 'form-input';
            input.style.display = 'block';
        }
        
        input.id = field.id;
        input.placeholder = field.placeholder;
        input.style.width = '100%';
        input.style.padding = '12px';
        input.style.border = '2px solid #ddd';
        input.style.borderRadius = '6px';
        input.style.fontSize = '16px';
        input.style.transition = 'border-color 0.3s';
        input.style.boxSizing = 'border-box';
        
        const errorMessage = document.createElement('div');
        errorMessage.className = 'error-message';
        errorMessage.id = field.errorId;
        errorMessage.textContent = field.type === 'email' ? 
            'Please enter a valid email address' : 
            `Please enter your ${field.label.toLowerCase()}`;
        errorMessage.style.color = '#e74c3c';
        errorMessage.style.fontSize = '14px';
        errorMessage.style.marginTop = '5px';
        errorMessage.style.display = 'none';
        errorMessage.style.width = '100%';
        
        formGroup.appendChild(label);
        formGroup.appendChild(input);
        formGroup.appendChild(errorMessage);
        contactForm.appendChild(formGroup);
    });
    
    const submitBtn = document.createElement('button');
    submitBtn.type = 'submit';
    submitBtn.className = 'submit-btn';
    submitBtn.textContent = 'Send Message';
    submitBtn.style.background = 'linear-gradient(135deg, #3498db, #2980b9)';
    submitBtn.style.color = 'white';
    submitBtn.style.border = 'none';
    submitBtn.style.padding = '15px 30px';
    submitBtn.style.fontSize = '18px';
    submitBtn.style.borderRadius = '6px';
    submitBtn.style.cursor = 'pointer';
    submitBtn.style.width = '100%';
    submitBtn.style.fontWeight = 'bold';
    submitBtn.style.transition = 'all 0.3s ease';
    submitBtn.style.display = 'block';
    submitBtn.style.boxSizing = 'border-box';
    
    contactForm.appendChild(submitBtn);
    contactContainer.appendChild(contactTitle);
    contactContainer.appendChild(contactForm);
    contactSection.appendChild(contactContainer);
    mainContent.appendChild(contactSection);
    
    document.body.appendChild(mainContent);
    
    // ===========================================
    // 8. FUNCTIONALITY CODE - FIXED MATCHING
    // ===========================================
    
    // Get elements
    const desktopBoxes = document.querySelectorAll('.nav-box');
    const hamburgerItems = document.querySelectorAll('.hamburger-item');
    const sections = document.querySelectorAll('.content-section');
    
    // Chapter data storage
    let currentChapter = null;
    let chapter7Data = [];
    let chapter8Data = [];
    let chapter9Data = [];
    
    // Function to switch sections - FIXED
    function switchSection(sectionId, clickedElement) {
        console.log('Switching to section ID:', sectionId);
        
        // Hide all sections
        sections.forEach(s => {
            s.style.display = 'none';
            s.classList.remove('active');
        });
        
        // Reset all navigation buttons
        desktopBoxes.forEach(b => {
            b.style.background = 'linear-gradient(135deg, #3498db, #2980b9)';
        });
        
        hamburgerItems.forEach(i => {
            i.style.backgroundColor = 'transparent';
            i.style.color = '#2c3e50';
        });
        
        // Activate clicked navigation button
        if (clickedElement) {
            if (clickedElement.classList.contains('nav-box')) {
                clickedElement.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
            } else if (clickedElement.classList.contains('hamburger-item')) {
                clickedElement.style.backgroundColor = '#3498db';
                clickedElement.style.color = 'white';
            }
        }
        
        // Show the selected section
        const selectedSection = document.getElementById(sectionId);
        if (selectedSection) {
            console.log('Found section, displaying it');
            selectedSection.style.display = 'block';
            selectedSection.classList.add('active');
        } else {
            console.log('Section not found with ID:', sectionId);
        }
        
        // Close hamburger menu
        hamburgerMenu.style.display = 'none';
        
        // Reset service section if needed
        if (sectionId === 'service') {
            resetServiceSection();
        }
    }
    
    // Add event listeners to desktop navigation - FIXED
    desktopBoxes.forEach((box) => {
        box.addEventListener('click', function() {
            const sectionId = this.getAttribute('data-section');
            console.log('Desktop box clicked, section:', sectionId);
            switchSection(sectionId, this);
        });
    });
    
    // Add event listeners to hamburger menu items - FIXED
    hamburgerItems.forEach((item) => {
        item.addEventListener('click', function() {
            const sectionId = this.getAttribute('data-section');
            console.log('Hamburger item clicked, section:', sectionId);
            switchSection(sectionId, this);
        });
    });
    
    // Hamburger menu toggle
    hamburgerBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        if (hamburgerMenu.style.display === 'block') {
            hamburgerMenu.style.display = 'none';
        } else {
            hamburgerMenu.style.display = 'block';
        }
    });
    
    // Close hamburger menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburgerMenu.contains(e.target) && !hamburgerBtn.contains(e.target)) {
            hamburgerMenu.style.display = 'none';
        }
    });
    
    // Add hover effects to home boxes
    const homeBoxElements = document.querySelectorAll('.home-box');
    homeBoxElements.forEach(box => {
        box.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        box.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add hover effects to navigation boxes
    desktopBoxes.forEach(box => {
        box.addEventListener('mouseenter', function() {
            if (!this.style.background.includes('e74c3c')) {
                this.style.transform = 'translateY(-3px)';
                this.style.boxShadow = '0 5px 10px rgba(52, 152, 219, 0.4)';
            }
        });
        
        box.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 3px 6px rgba(52, 152, 219, 0.3)';
        });
    });
    
    // Add hover effects to chapter buttons
    [chapter7Btn, chapter8Btn, chapter9Btn, removeBtn, addBtn, backBtn].forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add hover effect to submit button
    submitBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
        this.style.background = 'linear-gradient(135deg, #2980b9, #3498db)';
    });
    
    submitBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.background = 'linear-gradient(135deg, #3498db, #2980b9)';
    });
    
    // Add focus effects to form inputs
    document.querySelectorAll('.form-input').forEach(input => {
        input.addEventListener('focus', function() {
            this.style.borderColor = '#3498db';
        });
        
        input.addEventListener('blur', function() {
            if (this.value === '') {
                this.style.borderColor = '#ddd';
            }
        });
    });
    
    // SERVICE SECTION FUNCTIONS
    function resetServiceSection() {
        console.log('Resetting service section');
        chapterButtons.style.display = 'flex';
        actionButtons.style.display = 'none';
        codeDisplay.innerHTML = '<div style="text-align: center; padding: 50px; color: #95a5a6;">Select a chapter to view code examples</div>';
        currentChapter = null;
    }
    
    function runCodeExamples(chapter) {
        console.log('Running code examples for:', chapter);
        currentChapter = chapter;
        chapterButtons.style.display = 'none';
        actionButtons.style.display = 'flex';
        
        const outputDiv = document.getElementById('code-output');
        outputDiv.innerHTML = '';
        
        if (chapter === 'chapter7') {
            outputDiv.innerHTML += "<h3 style='color: #3498db;'>CHAPTER 7 - Creating Object</h3>";
            let student = {};
            student.name = "Abdirahmaan";
            student.age = 31;
            student.course = "java script";

            outputDiv.innerHTML += "Name: " + student.name + "<br>";
            outputDiv.innerHTML += "Age: " + student.age + "<br>";
            outputDiv.innerHTML += "Course: " + student.course + "<br><br>";

            chapter7Data = [student.name, student.age, student.course];
            
            outputDiv.innerHTML += "<hr style='border-color: #3498db; margin: 20px 0;'>";
            outputDiv.innerHTML += "<h4 style='color: #ecf0f1;'>Current Data Array:</h4>";
            chapter7Data.forEach((item, index) => {
                outputDiv.innerHTML += "Item " + (index + 1) + ": " + item + "<br>";
            });
            
        } else if (chapter === 'chapter8') {
            outputDiv.innerHTML += "<h3 style='color: #2ecc71;'>CHAPTER 8 - Object Methods</h3>";
            let teacher = {
                name: "jamiila",
                lecture: "java script",
                getInfo: function() {
                    return this.name + " teaches " + this.lecture;
                }
            };

            outputDiv.innerHTML += "Teacher Info: " + teacher.getInfo() + "<br><br>";
            outputDiv.innerHTML += "Object Keys: " + Object.keys(teacher).join(", ") + "<br>";
            outputDiv.innerHTML += "Object Values: " + Object.values(teacher).slice(0, 2).join(", ") + "<br><br>";
            
            chapter8Data = [teacher.name, teacher.lecture, teacher.getInfo()];
            
            outputDiv.innerHTML += "<hr style='border-color: #2ecc71; margin: 20px 0;'>";
            outputDiv.innerHTML += "<h4 style='color: #ecf0f1;'>Current Data Array:</h4>";
            chapter8Data.forEach((item, index) => {
                outputDiv.innerHTML += "Item " + (index + 1) + ": " + item + "<br>";
            });
            
        } else if (chapter === 'chapter9') {
            outputDiv.innerHTML += "<h3 style='color: #9b59b6;'>CHAPTER 9 - JSON and Arrays</h3>";
            
            let jsonData = {
                "name": "Abdirahmaan",
                "age": 31,
                "courses": ["JavaScript", "HTML", "CSS"]
            };

            outputDiv.innerHTML += "Name: " + jsonData.name + "<br>";
            outputDiv.innerHTML += "Age: " + jsonData.age + "<br>";
            outputDiv.innerHTML += "Courses: " + jsonData.courses.join(", ") + "<br><br>";
            
            let jsonString = JSON.stringify(jsonData);
            outputDiv.innerHTML += "JSON String: " + jsonString + "<br><br>";
            
            chapter9Data = [jsonData.name, jsonData.age, jsonData.courses];
            
            outputDiv.innerHTML += "<hr style='border-color: #9b59b6; margin: 20px 0;'>";
            outputDiv.innerHTML += "<h4 style='color: #ecf0f1;'>Current Data Array:</h4>";
            outputDiv.innerHTML += "Name: " + chapter9Data[0] + "<br>";
            outputDiv.innerHTML += "Age: " + chapter9Data[1] + "<br>";
            outputDiv.innerHTML += "Courses: " + chapter9Data[2].join(", ") + "<br>";
        }
    }
    
    function removeItem() {
        const outputDiv = document.getElementById('code-output');
        let currentData;
        
        if (currentChapter === 'chapter7') {
            currentData = chapter7Data;
        } else if (currentChapter === 'chapter8') {
            currentData = chapter8Data;
        } else if (currentChapter === 'chapter9') {
            currentData = chapter9Data;
        }
        
        if (currentData && currentData.length > 0) {
            if (currentChapter === 'chapter9') {
                if (currentData[2].length > 0) {
                    currentData[2].pop();
                }
            } else {
                currentData.pop();
            }
            displayCurrentData();
        }
    }
    
    function addItem() {
        const outputDiv = document.getElementById('code-output');
        let currentData;
        
        if (currentChapter === 'chapter7') {
            currentData = chapter7Data;
            currentData.push("New Student " + (currentData.length + 1));
        } else if (currentChapter === 'chapter8') {
            currentData = chapter8Data;
            currentData.push("New Method " + (currentData.length + 1));
        } else if (currentChapter === 'chapter9') {
            currentData = chapter9Data;
            currentData[2].push("New Course " + (currentData[2].length + 1));
        }
        
        displayCurrentData();
    }
    
    function displayCurrentData() {
        const outputDiv = document.getElementById('code-output');
        outputDiv.innerHTML = '';
        
        if (currentChapter === 'chapter7') {
            outputDiv.innerHTML += "<h3 style='color: #3498db;'>CHAPTER 7 - Current Data</h3>";
            if (chapter7Data.length === 0) {
                outputDiv.innerHTML += "<div style='color: #e74c3c;'>No data available. Click ADD to add items.</div>";
            } else {
                chapter7Data.forEach((item, index) => {
                    outputDiv.innerHTML += "Item " + (index + 1) + ": " + item + "<br>";
                });
            }
            
        } else if (currentChapter === 'chapter8') {
            outputDiv.innerHTML += "<h3 style='color: #2ecc71;'>CHAPTER 8 - Current Data</h3>";
            if (chapter8Data.length === 0) {
                outputDiv.innerHTML += "<div style='color: #e74c3c;'>No data available. Click ADD to add items.</div>";
            } else {
                chapter8Data.forEach((item, index) => {
                    outputDiv.innerHTML += "Item " + (index + 1) + ": " + item + "<br>";
                });
            }
            
        } else if (currentChapter === 'chapter9') {
            outputDiv.innerHTML += "<h3 style='color: #9b59b6;'>CHAPTER 9 - Current Data</h3>";
            outputDiv.innerHTML += "Name: " + chapter9Data[0] + "<br>";
            outputDiv.innerHTML += "Age: " + chapter9Data[1] + "<br>";
            if (Array.isArray(chapter9Data[2])) {
                outputDiv.innerHTML += "Courses: " + chapter9Data[2].join(", ") + "<br>";
            }
        }
        
        outputDiv.innerHTML += "<hr style='border-color: #95a5a6; margin: 20px 0;'>";
        outputDiv.innerHTML += "<div style='color: #95a5a6; font-style: italic;'>";
        outputDiv.innerHTML += "Total Items: " + (currentChapter === 'chapter9' ? chapter9Data[2].length : 
                             (currentChapter === 'chapter7' ? chapter7Data.length : 
                             chapter8Data.length)) + "</div>";
    }
    
    // Chapter button events
    chapter7Btn.addEventListener('click', () => runCodeExamples('chapter7'));
    chapter8Btn.addEventListener('click', () => runCodeExamples('chapter8'));
    chapter9Btn.addEventListener('click', () => runCodeExamples('chapter9'));
    
    // Action button events
    removeBtn.addEventListener('click', removeItem);
    addBtn.addEventListener('click', addItem);
    backBtn.addEventListener('click', resetServiceSection);
    
    // Form validation
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        // Name validation
        if (fullName === '') {
            document.getElementById('nameError').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('nameError').style.display = 'none';
        }
        
        // Email validation
        if (email === '' || !emailPattern.test(email)) {
            document.getElementById('emailError').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('emailError').style.display = 'none';
        }
        
        // Message validation
        if (message === '') {
            document.getElementById('messageError').style.display = 'block';
            isValid = false;
        } else {
            document.getElementById('messageError').style.display = 'none';
        }
        
        if (isValid) {
            alert('Thank you for your message! We will contact you soon.');
            contactForm.reset();
        }
    });
    
    console.log('Project JavaScript loaded successfully!');
    console.log('Available sections: home, about, service, contact');
});