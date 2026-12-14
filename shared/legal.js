// ------------------------ Content ------------------------

const EMAIL = 'ascoder1248@gmail.com';

const TERMS = `
    <h2>1. SCOPE, DEFINITIONS AND ACCEPTANCE</h2>
    <p>1.1 These Terms of Service (the "Terms") govern access to and use of the IGCSE Pseudocode IDE, including its hosted pseudocode editor, flowchart editor, reporting functionality and ancillary services (collectively, the "Service").</p>
    <p>1.2 For the purposes of these Terms, the "Operator" means the individual responsible for the operation and administration of the Service; the "User" means any natural or legal person accessing, using or otherwise interacting with the Service; and "Applicable Law" means the laws, regulations and mandatory legal requirements applicable to the relevant person, activity or jurisdiction.</p>
    <p>1.3 Access to and use of the Service is subject to these Terms to the extent permitted by Applicable Law. A User who does not accept these Terms shall discontinue use of the Service. These Terms shall be read in conjunction with the Privacy Policy, which separately describes the processing of personal information. Acceptance of these Terms shall not constitute consent to any processing for which separate consent is required by Applicable Law.</p>
    <p>1.4 The Service is intended for use by students, educators and other persons engaged in learning or teaching pseudocode. Access to the ordinary editor functionality does not require registration, creation of an account or payment of any fee.</p>
    <p>1.5 Where a User is a minor or otherwise lacks legal capacity, the permission or involvement of a parent or lawful guardian shall be required to the extent prescribed by Applicable Law. Nothing in these Terms shall confer legal capacity upon any person, establish the enforceability of an agreement otherwise unenforceable under Applicable Law, or derogate from mandatory protections afforded to minors.</p>
    <p>1.6 Eligibility to use the public bug-report submission functionality is restricted to persons who have attained the age of 18 years and possess the requisite legal capacity to submit the relevant material. A parent or lawful guardian may submit a report on behalf of a minor without disclosing the minor's personal information. This restriction shall not limit the exercise of statutory privacy rights or the submission of a privacy or safety complaint.</p>

    <h2>2. NATURE AND PERMITTED USE OF THE SERVICE</h2>
    <p>2.1 The Service is a free, open-source educational software application providing facilities for the creation, formatting and execution of pseudocode; the creation and execution of flowcharts; and the generation of trace tables.</p>
    <p>2.2 The Service is made available without user accounts, subscription charges, advertising, paid functionality or contractual service-level commitments.</p>
    <p>2.3 Subject to these Terms and Applicable Law, the User may access the hosted Service for lawful personal, educational, instructional and commercial purposes. The availability of the Service shall not be construed as an undertaking to provide continued access, maintenance, technical support or any specified level of functionality or performance.</p>

    <h2>3. EDUCATIONAL PURPOSE; ACCURACY; THIRD-PARTY MARKS</h2>
    <p>3.1 The Service is an independent educational project. It is not affiliated with, endorsed by, sponsored by or an official product of Cambridge University Press &amp; Assessment or Cambridge International Education.</p>
    <p>3.2 References to Cambridge, IGCSE or the relevant syllabuses are descriptive references to the educational subject matter supported by the Service. IGCSE is a trademark of Cambridge University Press &amp; Assessment. All third-party trademarks and proprietary designations remain the property of their respective proprietors.</p>
    <p>3.3 The interpreter, formatter, flowchart execution engine, trace-table generator, examples, diagnostic messages and related functionality constitute independent software implementations of pseudocode conventions. Such implementations incorporate assumptions and interpretations which may differ from official syllabuses, mark schemes, assessment requirements and examiner interpretations.</p>
    <p>3.4 The Service may produce erroneous results, recognise syntax that is not acceptable in an examination, reject otherwise valid syntax or otherwise behave inconsistently with official examination requirements. The successful execution or formatting of code shall not constitute verification of its validity for examination purposes.</p>
    <p>3.5 Responsibility for determining the suitability, correctness and compliance of any work with applicable educational or assessment requirements rests with the User. The Service does not constitute an official assessment, examination certification or guarantee of academic performance, and is not a substitute for the relevant official syllabus or instruction.</p>

    <h2>4. LOCAL PROCESSING; STORAGE; DATA LOSS</h2>
    <p>4.1 The Service executes pseudocode and flowcharts within the User's browser. The User's code files, flowcharts, trace-table contents and relevant preferences are maintained in local browser storage rather than in a remote file-storage service operated by the Operator.</p>
    <p>4.2 The Service does not provide remote storage, account synchronisation, backup or recovery facilities. Local data may be rendered inaccessible, corrupted or permanently deleted as a consequence of browser settings, clearance of website data, private browsing, changes to a browser or device, storage limitations, software defects, changes to the Service or its address, or other circumstances affecting the User's device.</p>
    <p>4.3 The User is responsible for maintaining independent copies of material whose preservation is required. The availability of automatic local storage shall not constitute a representation or warranty that the material will be preserved or recoverable.</p>
    <p>4.4 The simulated file system provided by the interpreter is not the actual file system of the User's device. Execution of programs and flowcharts may consume device resources and adversely affect the performance or responsiveness of the relevant browser tab.</p>

    <h2>5. USER CONTENT AND INTELLECTUAL PROPERTY</h2>
    <p>5.1 "User Content" means code, flowcharts, information and other material created, imported or supplied by the User in connection with the Service, including material incorporated into exported files or images.</p>
    <p>5.2 Except for the limited permissions expressly granted in respect of material submitted under Section 7, the Operator does not acquire ownership of User Content solely by reason of the User's access to or use of the Service. Any intellectual property rights subsisting in User Content shall remain vested in their respective lawful proprietors.</p>
    <p>5.3 The foregoing provision does not confer upon the User rights in the Operator's pre-existing software, examples, branding or other proprietary material, or rights in any third-party material incorporated into an output. The User is responsible for obtaining all permissions necessary for the lawful importation, use, reproduction and disclosure of material whose rights are held by another person.</p>
    <p>5.4 User Content maintained solely within local browser storage is not accessed by the Operator for advertising, artificial intelligence training or other unrelated secondary purposes. Processing and publication of voluntarily submitted material are governed by Section 7 and the Privacy Policy.</p>

    <h2>6. ACCEPTABLE USE</h2>
    <p>6.1 The User shall access and use the hosted Service in compliance with Applicable Law and shall not, whether directly or indirectly:</p>
    <ul>
        <li>(a) Obtain or attempt to obtain unauthorised access to the Service, its infrastructure, administrative accounts, credentials or other systems;</li>
        <li>(b) Introduce malicious code into the Service or otherwise use the Service to facilitate unlawful activity, compromise security or interfere with its lawful operation;</li>
        <li>(c) Deliberately overload the Service, initiate abusive automated requests, circumvent technical restrictions or rate limits, or misuse the reporting functionality for unsolicited or repetitive submissions;</li>
        <li>(d) Impersonate another person or entity or falsely represent an affiliation with, authorisation by or endorsement from the Service, the Operator or Cambridge;</li>
        <li>(e) Submit or publish unlawful, fraudulent, threatening, harassing, discriminatory, sexually exploitative, defamatory or otherwise infringing material;</li>
        <li>(f) Disclose personal information, private communications, passwords, credentials, access tokens, confidential material or other information without the requisite lawful authority; or</li>
        <li>(g) Infringe intellectual property rights or otherwise use the Service for the distribution of unlawful material.</li>
    </ul>
    <p>6.2 The restrictions in this Section apply to the hosted Service and its infrastructure. They shall not impose additional restrictions upon the exercise of rights independently granted under an applicable open-source software licence.</p>

    <h2>7. BUG REPORTS, SUBMISSIONS AND FEEDBACK</h2>
    <h3>7.1 Public disclosure</h3>
    <p>7.1.1 The reporting functionality is provided for the submission of software defect reports, technical observations and suggestions relating to the Service.</p>
    <p>7.1.2 Reports submitted directly through the Service are transmitted for immediate publication as public issues in the Service's GitHub repository under the Operator's GitHub account. Such submissions are not subject to pre-publication review or moderation.</p>
    <p>7.1.3 Material contained in a published issue may be accessed, reproduced, downloaded, indexed, archived or redistributed by any member of the public. Attribution of an issue to the Operator's GitHub account shall not constitute a representation that the Operator authored, verified, approved or endorsed the submitted material.</p>
    <p>7.1.4 The reporting form may be populated with the User's current code or flowchart, browser information, technical error messages and other diagnostic material. The User shall inspect and, where necessary, redact the contents prior to submission.</p>
    <p>7.1.5 Public reports shall not contain personal, sensitive or confidential information, including names, email addresses, telephone numbers, school names, location information, passwords or information relating to another person. Any information entered into an optional contact field may also be publicly disclosed. Matters requiring confidential communication shall be directed to the contact address specified in Section 13.</p>
    <h3>7.2 Authorisation and limited licence</h3>
    <p>7.2.1 By voluntarily submitting a public report, the User represents that the User is lawfully entitled to submit and disclose the material and authorises its publication on GitHub for the purposes of identifying, documenting, investigating and resolving issues relating to the Service.</p>
    <p>7.2.2 To the extent that the User holds the relevant rights and is legally competent to grant them, the User grants the Operator a non-exclusive, worldwide, royalty-free licence to reproduce, display, retain, edit, redact, remove and otherwise use the submitted material as reasonably necessary for the operation, maintenance, documentation and improvement of the Service.</p>
    <p>7.2.3 The Operator may incorporate and implement voluntarily submitted suggestions or feedback for the improvement of the Service. The licence granted under this Section does not effect a transfer of ownership of the User's intellectual property.</p>
    <p>7.2.4 All permissions granted under this Section are subject to Applicable Law, the User's statutory privacy rights and the Privacy Policy. The User may request removal of submitted material pursuant to Section 7.4. Removal of a report shall not require reversal of software modifications previously implemented using non-personal feedback. No licence under this Section shall supersede a statutory right to erasure, restriction or withdrawal of consent.</p>
    <h3>7.3 Submission through GitHub</h3>
    <p>7.3.1 The alternative reporting mechanism opens a pre-populated GitHub issue form. Submission through that mechanism is effected by the User through the User's own GitHub account and is subject to GitHub's Terms of Service, Privacy Statement and eligibility requirements.</p>
    <p>7.3.2 The public-disclosure conditions and content restrictions specified herein apply irrespective of the reporting mechanism selected.</p>
    <h3>7.4 Moderation, removal and complaints</h3>
    <p>7.4.1 The Operator reserves the right, to the extent permitted by Applicable Law, to investigate, edit, redact, close or delete reports, and to restrict use of the reporting endpoint where reasonably necessary to address unlawful content, abuse, infringement, privacy risks, security threats or operational requirements.</p>
    <p>7.4.2 No pre-publication moderation or automated moderation of report contents is performed. Automated rate-limiting measures may restrict the submission of reports. The Operator does not warrant the absence of unlawful, inaccurate or inappropriate material.</p>
    <p>7.4.3 Requests concerning removal, correction, unlawful content, privacy infringement or intellectual property infringement shall be submitted to the contact specified in Section 13. The request should identify the relevant issue by number or address, identify the material concerned and specify the grounds upon which action is sought. Only information reasonably necessary for assessment of the request should be supplied.</p>
    <p>7.4.4 The Operator shall assess such requests and take appropriate action in accordance with Applicable Law. Where required, the Operator shall communicate the determination, grounds for the determination and applicable avenues of redress. A request for reconsideration may be submitted to the same contact.</p>
    <p>7.4.5 Removal or redaction of material within the repository does not ensure removal of copies independently retained, indexed, archived or disseminated by third parties. This provision shall not limit any further action required by Applicable Law.</p>

    <h2>8. OPEN-SOURCE LICENSING AND THIRD-PARTY SERVICES</h2>
    <p>8.1 The original source code of the Service is made available in its public GitHub repository under the GNU Affero General Public License, version 3 or any later version (AGPL-3.0-or-later).</p>
    <p>8.2 Versions previously distributed under other licences remain subject to the licence terms applicable to those versions. Third-party software, libraries, fonts, icons and other components remain subject to their respective licence terms and applicable notices.</p>
    <p>8.3 Nothing in these Terms shall restrict, condition or derogate from rights granted under an applicable open-source licence. In the event of inconsistency concerning the exercise of such licence rights, the applicable open-source licence shall govern those rights.</p>
    <p>8.4 The Service depends upon third-party hosting, software delivery, font delivery and infrastructure providers, including GitHub Pages and Cloudflare. Third-party services and materials may be subject to independent contractual terms, licences and privacy policies. To the extent permitted by Applicable Law, the Operator is not responsible for the independent acts, omissions, services or policies of third-party providers.</p>

    <h2>9. AVAILABILITY, MODIFICATION AND DISCONTINUATION</h2>
    <p>9.1 The Operator may maintain, modify, restrict, suspend, replace or discontinue the Service, or any component thereof, subject to Applicable Law. The availability of the Service may also be affected by interruptions, modifications or cessation of third-party services.</p>
    <p>9.2 No undertaking is given as to continuous availability, compatibility with any particular browser or device, minimum period of operation, provision of technical assistance or maintenance of particular functionality. Any technical assistance made available shall be provided on a reasonable-efforts basis without a guaranteed response or resolution period, except where Applicable Law prescribes otherwise.</p>
    <p>9.3 Notice of material modifications or discontinuation shall be provided where required by Applicable Law or reasonably practicable. Locally stored material may become inaccessible upon modification or discontinuation. Public GitHub issues may remain available independently of the continued operation of the Service.</p>

    <h2>10. DISCLAIMER OF WARRANTIES</h2>
    <p>10.1 TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE SERVICE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS.</p>
    <p>10.2 The Operator disclaims express, implied and statutory warranties to the extent lawfully disclaimable, including warranties of accuracy, completeness, reliability, fitness for a particular purpose, uninterrupted availability and freedom from defects or errors.</p>
    <p>10.3 No representation or warranty is made that the Service will satisfy the User's educational or examination requirements, produce accurate or valid examination answers, preserve User Content, operate without interruption or remain free from security incidents.</p>
    <p>10.4 Nothing in these Terms shall exclude or restrict any warranty, condition, guarantee, duty or remedy which cannot lawfully be excluded or restricted.</p>

    <h2>11. LIMITATION OF LIABILITY</h2>
    <p>11.1 To the maximum extent permitted by Applicable Law, the Operator shall not be liable for indirect, incidental, special or consequential loss or damage arising out of or in connection with access to, use of or inability to use the Service, including loss of locally stored content, loss of opportunity, interruption of study or adverse educational outcomes.</p>
    <p>11.2 Nothing in these Terms shall exclude or restrict liability for fraud, wilful misconduct or any other act, omission or category of liability in respect of which exclusion or limitation is prohibited by Applicable Law.</p>
    <p>11.3 The User remains responsible for the User's use of the Service and for the material the User chooses to submit or publish. An adult User who intentionally submits unlawful material or deliberately abuses the hosted infrastructure may be liable for direct losses arising from such conduct to the extent provided by Applicable Law.</p>
    <p>11.4 The exclusions and limitations contained herein shall operate subject to mandatory consumer-protection, privacy and other statutory rights. No provision of these Terms shall be construed as a waiver of a right or remedy which cannot lawfully be waived.</p>

    <h2>12. GOVERNING LAW, DISPUTE RESOLUTION, SEVERABILITY AND AMENDMENT</h2>
    <p>12.1 These Terms shall be governed by and construed in accordance with the laws of India, without prejudice to mandatory laws and protections applicable in the User's jurisdiction.</p>
    <p>12.2 Subject to Applicable Law, disputes arising out of or in connection with the Service or these Terms may be submitted to the competent courts in India. This provision is not an exclusion of any jurisdiction, forum or remedy available to the User under mandatory law.</p>
    <p>12.3 A party may seek informal resolution by communicating with the Operator prior to commencing proceedings. Such communication shall not be a mandatory precondition to the exercise of a statutory right or pursuit of a legal remedy.</p>
    <p>12.4 Where any provision, or part thereof, is held unlawful, invalid or unenforceable, the remaining provisions shall continue to have effect to the extent permitted by Applicable Law and capable of independent operation.</p>
    <p>12.5 The Operator may amend these Terms to reflect changes in the Service, operational practices or Applicable Law. The amended Terms shall be published on the Service's website. Material amendments shall be communicated by an appropriate website notice where required by law or reasonably practicable. Prior versions may remain available in the public repository history.</p>
    <p>12.6 No amendment shall derogate from accrued rights or operate retrospectively where prohibited by Applicable Law. Continued access to or use of the Service following the effective date of an amendment shall be subject to the amended Terms to the extent permitted by Applicable Law.</p>

    <h2>13. GRIEVANCE REDRESSAL AND LEGAL CONTACT</h2>
    <p>Grievance Officer: Aryan Singhal<br>Location: India<br>Email: <a href="mailto:${EMAIL}">${EMAIL}</a></p>
    <p>13.1 The foregoing contact is designated for legal notices, complaints, privacy requests, copyright and trademark infringement notices, security-related communications and requests for removal of material.</p>
    <p>13.2 Grievances shall be assessed and responses provided within the applicable statutory time limits. Additional provisions concerning the processing of personal information and the exercise of privacy rights are set forth in the Privacy Policy.</p>
`;

const PRIVACY = `
    <h2>1. SCOPE, APPLICATION AND DEFINITIONS</h2>
    <p>1.1 This Privacy Policy (the "Policy") sets forth the categories of information processed, the purposes and means of such processing, the recipients of information, applicable retention arrangements, and the rights and remedies available to individuals in connection with the operation of the IGCSE Pseudocode IDE, including its code editor, flowchart editor, bug-reporting functionality and ancillary services (collectively, the "Service").</p>
    <p>1.2 The "Operator" means the individual responsible for the operation of the Service and for the processing of personal information in respect of which the Operator determines the purposes and means of processing. Where the relevant legislation applies, the Operator acts as the data controller or Data Fiduciary in respect of such processing. The Operator's designated privacy and grievance contact is specified in Section 12.</p>
    <p>1.3 A "User" or "Data Subject" means a natural person accessing the Service or whose personal information is processed in connection with the Service. "Personal information" means information relating to an identified or identifiable natural person, including information constituting personal data or personal information under applicable data-protection legislation. "Processing" includes the collection, recording, storage, use, transmission, disclosure, retention, restriction and erasure of such information.</p>
    <p>1.4 "Applicable Data Protection Law" means the data-protection, privacy and related statutory requirements applicable to the relevant processing activity, including, where applicable and to the extent in force, the Digital Personal Data Protection Act, 2023 and its implementing rules, the General Data Protection Regulation (EU) 2016/679 ("GDPR"), the United Kingdom General Data Protection Regulation ("UK GDPR"), and other applicable national or regional legislation.</p>
    <p>1.5 The ordinary editor functionality does not require the creation of a user account or the provision of a name, email address, payment information or other registration information. Code, flowcharts and associated work are stored and executed locally. The Operator does not ordinarily receive the contents of such work, except where material is voluntarily disclosed through the reporting functionality or private correspondence.</p>
    <p>1.6 The operation of the Service involves the transmission of technical information, including Internet Protocol addresses, to external hosting, infrastructure, resource-delivery and analytics providers. Voluntary bug reports are publicly disclosed through GitHub. Private correspondence is received and retained separately from the public reporting system.</p>
    <p>1.7 The Service does not set cookies in its current operation and does not employ targeted advertising, behavioural profiling, session-recording technology or artificial intelligence functionality. Residual cookies and information associated with a discontinued analytics system are addressed in Section 7.</p>

    <h2>2. LOCAL DEVICE PROCESSING AND STORAGE</h2>
    <p>2.1 The Service employs browser-based local storage and session storage for the operation and continuity of its client-side functionality.</p>
    <p>2.2 The following categories of information are maintained in local browser storage:</p>
    <ul>
        <li>(a) Code files, their names and information identifying the currently selected file, for the purpose of saving and restoring pseudocode work;</li>
        <li>(b) Flowcharts, their names and trace-table contents, including values entered by the User, for the purpose of saving and restoring flowchart work;</li>
        <li>(c) Display themes, display modes, editor fonts, layout configurations, panel preferences and associated settings, for the purpose of preserving the User's configuration of the Service; and</li>
        <li>(d) Indicators recording whether introductory tours have previously been displayed, for the purpose of avoiding unnecessary repetition of such tours.</li>
    </ul>
    <p>2.3 Current code or flowchart contents and recent technical error information may be transferred into browser session storage when the reporting form is opened. Such information is used to populate the form for inspection, amendment or redaction prior to voluntary submission.</p>
    <p>2.4 Information in local storage ordinarily remains on the device until deleted by the User, removed by the Service or cleared by the browser. Information in session storage is ordinarily retained until termination of the relevant browser session or tab. The precise operation of such storage is subject to the User's browser settings and implementation.</p>
    <p>2.5 The Operator does not have remote access through the Service to locally stored code, flowcharts, trace-table entries, program inputs, console outputs, imported files or preferences. Execution of code and flowcharts, importation of files and generation of exports occur locally. The ordinary operation of these facilities does not transmit such material to the Operator's servers.</p>
    <p>2.6 Where a User voluntarily includes locally stored material in a bug report or private communication, the corresponding copy is transmitted and processed pursuant to Sections 5 and 6.</p>
    <p>2.7 Local files and preferences may be deleted through the relevant facilities of the Service or the browser's website-data controls. Clearance of website data may result in permanent loss of such material. The Operator does not provide remote backup, recovery or synchronisation facilities.</p>

    <h2>3. AUTOMATIC COLLECTION AND THIRD-PARTY RECIPIENTS</h2>
    <p>3.1 Access to the Service involves requests issued by the User's browser to the hosting provider and, where applicable, to external resource-delivery and infrastructure providers. Such requests may disclose the following technical information:</p>
    <ul>
        <li>(a) The Internet Protocol ("IP") address associated with the connection, from which approximate geographic information may be derived;</li>
        <li>(b) Browser type and version, operating-system information, device category and other standard request headers;</li>
        <li>(c) Information concerning the requested resource, the requesting website and the referring page, to the extent transmitted by the browser; and</li>
        <li>(d) Request timestamps and other technical information necessary for resource delivery, service administration, diagnosis of failures and protection against abuse.</li>
    </ul>
    <p>3.2 The Service does not request permission to access a device's camera, microphone, precise geolocation, contacts or comparable device-controlled resources. The ordinary editor functionality does not require disclosure of identity documents, account credentials, payment details or financial information. Sensitive or confidential personal information is not requested through the public reporting functionality and shall not be included in public submissions.</p>
    <p>3.3 The technical service providers and associated processing operations are as follows:</p>
    <ul>
        <li>(a) GitHub Pages: Provision of website hosting and delivery of the Service's files. Information received may include IP addresses, browser information and request data. GitHub states that visitor IP addresses are logged for security purposes.</li>
        <li>(b) Cloudflare: Provision of website analytics, domain-name system services, hosting of the bug-report endpoint and delivery of libraries through cdnjs. Information received may include technical request data, analytics measurements and, in connection with direct bug-report submissions, report contents, IP addresses and associated request logs.</li>
        <li>(c) jsDelivr: Delivery of software libraries, stylesheets and fonts used by the editor functionality. Information received may include IP addresses, browser information and request data, including information processed by its underlying content-delivery providers.</li>
        <li>(d) unpkg: Delivery of a console library component. Information received may include IP addresses, browser information and request data.</li>
        <li>(e) esm.sh: Delivery of flowchart libraries and associated dependencies. Information received may include IP addresses, browser information and request data.</li>
        <li>(f) Google Fonts: Delivery of editor fonts. Information received may include IP addresses, browser information, requested font resources and referrer information where transmitted.</li>
        <li>(g) Font Awesome: Delivery of icons through a font and icon kit. Information received may include IP addresses, browser information and request data. The kit also records page-view counts against the Operator's account.</li>
    </ul>
    <p>3.4 The providers identified above are contacted in connection with the pages that use the relevant resources. This Policy and the Terms of Service are displayed within the code editor, flowchart editor and bug-report pages, and viewing them involves the providers used by the relevant page.</p>
    <p>3.5 Ordinary library, stylesheet, icon and font requests do not intentionally contain the User's code, flowcharts, local files or program inputs. The providers may process technical information pursuant to their respective privacy policies, operational requirements and contractual arrangements, and may utilise additional infrastructure or delivery providers. The precise periods of retention of provider-controlled technical information may differ between providers.</p>
    <p>3.6 The domain-name system for the Service is provided by Cloudflare. Ordinary page requests for the main website are delivered directly through GitHub Pages rather than through the Operator's Cloudflare Worker. The Worker is utilised for direct bug-report submissions.</p>

    <h2>4. ANALYTICS AND WEBSITE MEASUREMENT</h2>
    <p>4.1 The code editor, flowchart editor and bug-report page utilise Cloudflare Web Analytics for aggregate measurement of website usage and performance.</p>
    <p>4.2 Measurements transmitted through the analytics script may include:</p>
    <ul>
        <li>(a) The page accessed and the referring page, where available;</li>
        <li>(b) Browser and device categories;</li>
        <li>(c) Approximate geographic information, including the country associated with the request; and</li>
        <li>(d) Page-loading times and related website-performance measurements.</li>
    </ul>
    <p>4.3 Cloudflare receives network information necessary to process the analytics request. According to Cloudflare's description of its Web Analytics product, the product does not employ cookies, browser local storage or fingerprinting to identify individuals for analytics purposes, and visitor IP addresses are not retained as part of the analytics data displayed to the Operator.</p>
    <p>4.4 Analytics information accessible to the Operator comprises aggregate statistical information, including page-view counts, visit counts, country-level statistics, referring websites, browser categories and performance measurements. The Operator does not utilise the analytics system to identify individual visitors, record the User's code or flowchart contents, monitor individual editor activity, construct behavioural profiles or deliver advertising.</p>
    <p>4.5 Retention and aggregation of analytics measurements are subject to the applicable Cloudflare product and dataset settings. Non-identifying aggregate statistics may be retained for historical comparison and evaluation of the Service.</p>
    <p>4.6 Browser privacy controls and content-blocking functionality may prevent the transmission of certain analytics requests. The core editor functionality is not conditional upon completion of analytics requests. Restriction of other external resource requests may, however, affect the availability or operation of Service functionality.</p>

    <h2>5. VOLUNTARY BUG-REPORT SUBMISSIONS</h2>
    <h3>5.1 Categories of submitted information</h3>
    <p>5.1.1 Submission of a bug report is voluntary and is not a prerequisite for access to the ordinary editor functionality.</p>
    <p>5.1.2 Where the reporting form is opened through the Service, it may be populated with the following information:</p>
    <ul>
        <li>(a) Identification of the page on which the reported problem occurred;</li>
        <li>(b) The browser user-agent string, potentially including browser version and operating-system information;</li>
        <li>(c) The most recent JavaScript error and associated technical stack trace, which may include references to installed browser extensions or technical addresses;</li>
        <li>(d) The most recent console error, which may reproduce a line of the User's code;</li>
        <li>(e) The current code file or flowchart, subject to the applicable character limits of the form; and</li>
        <li>(f) A template for specifying the problem, reproduction steps and expected and actual behaviour.</li>
    </ul>
    <p>5.1.3 Additional information voluntarily supplied by a submitter may include the report title, description and, where the relevant field is available, contact information. The current reporting form does not provide file-attachment functionality.</p>
    <p>5.1.4 Pre-population of the reporting form occurs through local browser session storage. The opening of the reporting form does not, by itself, transmit its contents to the Operator's reporting endpoint. The submitter may inspect, modify or delete pre-populated information prior to transmission.</p>
    <p>5.1.5 All material contained in a submitted report, including code, diagnostic information and information entered into any contact field, may be publicly disclosed. Personal, sensitive or confidential information, whether relating to the submitter or another person, shall not be included in such submissions.</p>
    <h3>5.2 Direct submission through the Service</h3>
    <p>5.2.1 Upon direct submission, the contents of the report are transmitted to the Operator's Cloudflare Worker at the designated reporting endpoint. The Worker transmits the submitted information to GitHub through its application programming interface, resulting in the creation of a public issue in the Service's repository under the Operator's GitHub account.</p>
    <p>5.2.2 The Worker does not maintain a separate database of submitted report contents and does not require authentication by the submitter. Cloudflare receives the originating IP address and associated request information. IP addresses are used for rate limiting and prevention of abusive submissions.</p>
    <p>5.2.3 Cloudflare maintains HTTP request logs in connection with the reporting endpoint. Such logs may contain the source IP address, request timestamp, request method, path and response status. The Operator may access these logs through the Cloudflare dashboard. Retention is governed by the applicable Cloudflare dataset, plan and configuration. Detailed application logging for the Worker is disabled.</p>
    <p>5.2.4 Reports submitted through the direct reporting mechanism are published immediately, without prior review or moderation. Published issues are publicly accessible and may be viewed, copied, indexed, archived or redistributed by third parties. Submission through the reporting functionality is not a confidential means of communication.</p>
    <h3>5.3 Submission through a GitHub account</h3>
    <p>5.3.1 Where the alternative reporting mechanism is selected, the User's browser opens a GitHub issue form containing the information prepared in the Service's reporting form. Such information may be included in a request to GitHub or in the address of the pre-populated form before an issue is published.</p>
    <p>5.3.2 Reports submitted through this mechanism are not transmitted to the Operator's Cloudflare Worker. Upon submission through GitHub, the issue is published under the User's GitHub account. GitHub may associate the submission with account, profile and other information held by GitHub. Such processing is governed by GitHub's applicable terms and Privacy Statement.</p>
    <p>5.3.3 The report contents shall be reviewed and any personal, sensitive or confidential information removed prior to the selection of either submission mechanism.</p>
    <h3>5.4 Public retention, removal and redaction</h3>
    <p>5.4.1 Submitted reports are generally retained in the public GitHub repository for purposes relating to development, issue documentation and maintenance of the Service, unless removed or redacted.</p>
    <p>5.4.2 A person seeking removal or redaction of personal information from a published issue may submit a request to the designated contact specified in Section 12, identifying the issue by number or address and specifying the material concerned. Such requests shall be assessed and appropriate action taken in accordance with applicable law.</p>
    <p>5.4.3 The Operator's ability to remove or redact information is limited to material and systems within the Operator's control. Removal or redaction of a GitHub issue does not ensure deletion of information previously copied, archived, indexed or otherwise retained independently by third parties, including search engines and GitHub's independent systems. Further reasonable action shall be taken where required by applicable law.</p>
    <p>5.4.4 Privacy complaints, security-related communications and matters requiring confidential correspondence shall be directed to the private contact specified in Section 12 rather than submitted as public issues.</p>

    <h2>6. PRIVATE CORRESPONDENCE</h2>
    <p>6.1 Where a person contacts the Operator by email, the Operator receives the sender's email address, the contents of the communication and any additional information or attachments voluntarily supplied. Email services are provided through Google Gmail.</p>
    <p>6.2 Such information is processed for the purposes of responding to communications, investigating reported problems, providing support, administering grievances and privacy requests, and protecting or exercising legal rights.</p>
    <p>6.3 Correspondence is generally retained in the Operator's mailbox without a fixed deletion date for reference and record-keeping, subject to applicable retention and deletion requirements. A person may request deletion of correspondence or other personal information that is no longer necessary for the relevant purpose.</p>
    <p>6.4 Information may be retained where necessary in connection with an unresolved matter, compliance with a legal obligation, or the establishment, exercise or defence of legal claims.</p>
    <p>6.5 Private email correspondence is not published through the Service's public bug-reporting system.</p>

    <h2>7. HISTORICAL PROCESSING</h2>
    <p>7.1 Prior versions of the Service utilised Google Analytics 4. The Google Analytics script is no longer loaded by the current Service.</p>
    <p>7.2 Information retained in the historical Google Analytics property may include website and referrer information, page-view and session measurements, approximate geographic information, browser and device information, randomly assigned browser identifiers and usage events. The historical custom usage events concerned counts and configuration changes rather than code or message contents.</p>
    <p>7.3 Under a previous implementation of the reporting functionality, certain report information was included in page addresses. Consequently, historical records of report-page addresses may have contained portions of Users' code or error information. A data-deletion request has been submitted to Google in respect of the affected address field. Any remaining historical information is subject to the provider's applicable deletion and retention processes.</p>
    <p>7.4 The historical Google Analytics property was configured with retention periods of two months for event-level information and fourteen months for user-level information. Standard aggregate reports may remain available indefinitely and may be retained for historical comparison. Google Signals and optional data-sharing settings were disabled for the historical property.</p>
    <p>7.5 Cookies associated with the former Google Analytics implementation may remain in the browsers of returning Users. The current Service does not read or write such legacy cookies. They may be removed through the browser's website-data controls.</p>
    <p>7.6 Bug reports submitted under previous implementations remain publicly accessible in the GitHub issue history unless removed or redacted. The removal and redaction provisions of Section 5.4 apply equally to such historical reports.</p>

    <h2>8. PURPOSES OF PROCESSING AND LEGAL BASES</h2>
    <p>8.1 Personal information is processed only for the purposes described in this Policy, subject to Applicable Data Protection Law. The purposes and associated legal bases set forth below apply to the extent that the relevant processing is subject to the GDPR or UK GDPR. References to Article 6 are to the applicable GDPR or UK GDPR framework.</p>
    <p>8.2 Provision and operation of the Service. Technical connection information and resource-request data are processed to deliver and operate the Service. Where personal information is processed under the Operator's responsibility, the applicable legal basis is the legitimate interest in providing the requested Service pursuant to Article 6(1)(f), subject to applicable requirements governing access to and storage of information on terminal equipment.</p>
    <p>8.3 Local functionality and configuration. Locally stored information is used to provide the requested editor functionality and preserve the User's work and preferences. Insofar as personal information is processed by the Operator for such purposes, the relevant legitimate interest is the provision of the requested functionality pursuant to Article 6(1)(f). Consent shall be obtained where required by applicable law.</p>
    <p>8.4 Analytics and performance measurement. Technical analytics measurements and aggregate statistics are processed to assess usage, performance and operation of the Service. Where such processing involves personal information, the applicable legitimate interest under Article 6(1)(f) is the evaluation and improvement of the Service, where such reliance is lawful. Where consent is required, Article 6(1)(a) shall apply where valid consent has been obtained.</p>
    <p>8.5 Investigation of reported defects. Submitted report contents, diagnostic information and relevant correspondence are processed to investigate, document and resolve technical problems and maintain or improve the Service. The relevant legitimate interest under Article 6(1)(f) is the maintenance and development of the Service. Consent shall be obtained where required in respect of the collection or disclosure of submitted information.</p>
    <p>8.6 Public disclosure of reports. The publication of voluntarily supplied report contents is effected for the purpose of making a public issue available in the Service's repository. The stated legal basis for the public disclosure of personal information in reports is consent under Article 6(1)(a), to the extent valid consent has been obtained. Any separate processing for investigation of the reported defect is addressed in Section 8.5.</p>
    <p>8.7 Security, prevention of abuse and operational continuity. IP-based rate-limiting information, technical request logs and relevant diagnostic information are processed to prevent abusive activity, protect infrastructure and maintain availability. The relevant legitimate interests under Article 6(1)(f) are the security and integrity of the Service. Processing necessary for compliance with an applicable legal obligation is based on Article 6(1)(c), where applicable.</p>
    <p>8.8 Communications, grievances and legal matters. Correspondence and information reasonably necessary to identify and assess a matter are processed for responding to enquiries, addressing complaints, administering privacy requests and protecting legal rights. The applicable legitimate interests under Article 6(1)(f) are communication, grievance administration and the protection of legal rights. Where processing is required by an applicable legal obligation, Article 6(1)(c) applies.</p>
    <p>8.9 Reliance upon legitimate interests is subject to the applicable balancing of those interests against the interests, rights and freedoms of the affected Data Subject, with particular consideration given to the rights of children. The legal grounds applicable under other jurisdictions, including India, shall be determined in accordance with their respective statutory requirements.</p>
    <p>8.10 Where consent is required by law, such consent shall be obtained in the legally prescribed manner. Mere access to the Service, acknowledgement of this Policy or acceptance of the Terms of Service shall not constitute blanket consent or a substitute for separate consent required by law. Where processing is based on consent, consent may be withdrawn without affecting the lawfulness of processing undertaken before withdrawal.</p>
    <p>8.11 The Operator does not sell or rent personal information, disclose it for targeted advertising, send marketing communications, use it for training artificial intelligence models or subject individuals to decisions based on automated profiling.</p>
    <p>8.12 Disclosure of report contents and provision of personal information through private correspondence are voluntary. Standard network and technical information is required for ordinary website and resource requests. Restriction of requests to essential external providers may result in the unavailability of corresponding Service functionality.</p>

    <h2>9. PROCESSING RELATING TO CHILDREN</h2>
    <p>9.1 The Service is an educational tool intended for use by secondary-school students, including persons who are minors. Processing of personal information relating to children is subject to the additional protections prescribed by Applicable Data Protection Law.</p>
    <p>9.2 The ordinary editor functionality does not require an account, disclosure of age, name, password, contact information or other registration information. Code and flowchart functionality principally operates through local processing and browser storage.</p>
    <p>9.3 Technical connection information is transmitted to relevant providers in accordance with Section 3, and aggregate website measurement is undertaken in accordance with Section 4. The Service does not employ targeted advertising or intentionally construct behavioural profiles of children.</p>
    <p>9.4 Under the Terms of Service, public bug-report submissions are restricted to persons aged 18 years or older who possess the requisite legal capacity to submit material. A parent or lawful guardian may submit a report on behalf of a minor without including the minor's personal information.</p>
    <p>9.5 The Service does not currently collect dates of birth or operate an age-verification or verifiable parental-consent mechanism. The Operator does not authorise or request the submission of personal information relating to children through the public reporting functionality. A public report shall not disclose a child's name, email address, school, contact details or other identifying information.</p>
    <p>9.6 Where a child, parent or lawful guardian considers that a child's personal information has been improperly processed or published, a request may be submitted to the designated private contact specified in Section 12. The matter shall be assessed and appropriate action taken in accordance with applicable parental-consent, access, restriction, correction and erasure requirements.</p>
    <p>9.7 Where Applicable Data Protection Law requires verifiable parental or guardian consent, prohibits particular processing activities relating to children, or imposes other child-specific requirements, those requirements shall govern the relevant processing. Mere parental permission to access the Service or to submit a report shall not be treated as a substitute for any prescribed consent mechanism.</p>

    <h2>10. DISCLOSURE, CROSS-BORDER PROCESSING, RETENTION AND SECURITY</h2>
    <h3>10.1 Recipients and international processing</h3>
    <p>10.1.1 Personal information may be disclosed to or received by the technical providers identified in Section 3, Google in connection with private correspondence and historical analytics, and GitHub in connection with issue publication. Contents of publicly submitted reports are disclosed to the general public.</p>
    <p>10.1.2 Information may also be disclosed where reasonably necessary to comply with a legal obligation, respond to a lawful request of a competent authority, address a security incident or establish, exercise or defend legal rights, subject to applicable law.</p>
    <p>10.1.3 The Operator is based in India. Relevant providers utilise international infrastructure, including infrastructure located in the United States, Europe and other jurisdictions. Accordingly, information may be processed or stored outside the jurisdiction in which the Data Subject resides, including in jurisdictions having different data-protection requirements.</p>
    <p>10.1.4 Where international transfers are subject to statutory restrictions, the relevant transfer shall be governed by the applicable legal transfer mechanism and required safeguards, including an applicable adequacy decision or appropriate contractual safeguards where relevant. Information concerning applicable transfer arrangements may be requested from the contact specified in Section 12. Processing arrangements may differ between providers.</p>
    <h3>10.2 Retention of information</h3>
    <p>10.2.1 The following retention arrangements or retention criteria apply to the categories of information described in this Policy:</p>
    <ul>
        <li>(a) Work and preferences held in the User's local browser storage: ordinarily retained until deleted by the User or cleared by the browser.</li>
        <li>(b) Information maintained in browser session storage for the bug-report form: ordinarily retained until termination of the relevant browser session or tab.</li>
        <li>(c) Public GitHub issues, including historically submitted reports: generally retained until removed or redacted.</li>
        <li>(d) Cloudflare HTTP request logs and rate-limiting information: retained in accordance with the applicable provider dataset, plan and rate-limiting configuration.</li>
        <li>(e) Website analytics: retained in accordance with the applicable Cloudflare product and aggregation settings; non-identifying aggregate statistics may be retained for historical comparison.</li>
        <li>(f) Technical information received by other external providers: retained in accordance with the respective providers' purposes, policies and service settings.</li>
        <li>(g) Private correspondence: generally retained without a fixed deletion date, subject to applicable retention and deletion requirements and the purposes specified in Section 6.</li>
        <li>(h) Historical Google Analytics information: retained in accordance with Section 7.</li>
    </ul>
    <p>10.2.2 Limited information may be retained beyond the ordinary retention period where necessary to comply with a statutory obligation, resolve an outstanding dispute or security matter, or establish, exercise or defend legal claims. Information for which continued retention is no longer necessary shall be subject to applicable erasure requirements.</p>
    <h3>10.3 Information security</h3>
    <p>10.3.1 The website utilises HTTPS for network transmission. The direct reporting endpoint employs rate-limiting and submission-size restrictions intended to reduce abuse. Access to administrative functions and Operator-controlled provider accounts is restricted to authorised access.</p>
    <p>10.3.2 The Operator shall apply reasonable technical and organisational measures for the protection of personal information within the Operator's control, subject to Applicable Data Protection Law. The security of internet transmission, browser-based storage and third-party infrastructure cannot be guaranteed in all circumstances. Information deliberately published in a public GitHub issue shall not be treated as confidential.</p>
    <p>10.3.3 In the event of a personal-information security incident, the Operator shall investigate and take appropriate action, including notification to affected persons and competent authorities where prescribed by Applicable Data Protection Law.</p>

    <h2>11. DATA SUBJECT RIGHTS AND PROCEDURE FOR EXERCISE</h2>
    <p>11.1 Subject to the territorial scope, conditions, limitations and exceptions prescribed by Applicable Data Protection Law, a Data Subject may be entitled to exercise one or more of the following rights:</p>
    <ul>
        <li>(a) The right to obtain information regarding the processing of personal information, the purposes of processing and the recipients or categories of recipients of disclosed information;</li>
        <li>(b) The right to access personal information and obtain a copy of applicable personal information undergoing processing;</li>
        <li>(c) The right to rectification, correction, completion or updating of inaccurate or incomplete information;</li>
        <li>(d) The right to erasure or deletion of personal information in the circumstances prescribed by law;</li>
        <li>(e) The right to restriction of processing or to object to particular processing, including processing based on legitimate interests, where applicable;</li>
        <li>(f) The right to withdraw consent where consent constitutes the legal basis for processing;</li>
        <li>(g) The right to receive personal information in a portable format or request its transfer, where applicable;</li>
        <li>(h) The right to nominate another individual to exercise statutory rights in the circumstances prescribed by applicable law; and</li>
        <li>(i) The right to grievance redressal and to lodge a complaint before the competent data-protection or supervisory authority.</li>
    </ul>
    <p>11.2 A request for exercise of a right shall be submitted to the designated contact specified in Section 12. The request shall identify the right sought to be exercised and include information reasonably necessary to identify the corresponding record, such as the relevant issue number, approximate submission date or other identifying particulars. Excessive information, passwords or identity documents shall not be submitted unless their provision is reasonably necessary and specifically requested through an appropriate means.</p>
    <p>11.3 Where reasonably necessary, proportionate measures may be applied to verify the requesting person's identity or authority to act on behalf of another person. Requests shall be assessed and responded to within the time limits prescribed by the applicable legislation. Where a request cannot lawfully be fulfilled, the relevant grounds and available avenues of redress shall be communicated to the extent required by law.</p>
    <p>11.4 The absence of user accounts and a user database limits the Operator's ability to identify individual visitors from aggregate statistical information. The Operator cannot remotely access, amend or erase information held exclusively in a User's browser. Such information may be controlled using the local facilities specified in Section 2.</p>
    <p>11.5 Where information is maintained by a third-party service provider, the Operator shall address or facilitate requests concerning such information to the extent required by Applicable Data Protection Law and within the scope of the Operator's responsibility.</p>
    <p>11.6 A Data Subject may submit a complaint to a competent data-protection or supervisory authority in a jurisdiction in which the Data Subject is entitled to seek redress. Depending upon the applicable legislation and the relevant statutory mechanism being in force, such authorities may include the Data Protection Board of India, a competent supervisory authority in the European Economic Area, or the United Kingdom Information Commissioner's Office.</p>

    <h2>12. PRIVACY CONTACT AND GRIEVANCE REDRESSAL</h2>
    <p>Privacy Contact and Grievance Officer: Aryan Singhal<br>Location: India<br>Email: <a href="mailto:${EMAIL}">${EMAIL}</a></p>
    <p>12.1 The contact specified above is designated for communications concerning the processing of personal information, access and deletion requests, withdrawal of consent, children's privacy, grievances, requests for removal or redaction of personal information from public reports, and other matters arising under this Policy.</p>
    <p>12.2 A parent or lawful guardian submitting a request on behalf of a child shall provide only the information reasonably necessary to identify the relevant matter and establish the authority to act where such verification is required.</p>

    <h2>13. AMENDMENT AND LEGAL EFFECT</h2>
    <p>13.1 The Operator reserves the right to revise this Policy to reflect changes in processing activities, third-party providers, Service functionality or Applicable Data Protection Law.</p>
    <p>13.2 The current version of this Policy shall be published on the Service's website. Notice of material changes shall be provided where required by law or reasonably practicable. Where any modification requires fresh consent, such consent shall be obtained in accordance with the applicable legal requirements.</p>
    <p>13.3 This Policy is a disclosure concerning the processing of information. Nothing herein shall constitute a waiver or restriction of a statutory privacy right, authorise processing prohibited by applicable law, or cause acceptance of the Terms of Service to constitute consent to processing for which separate consent is legally required.</p>
`;

// ------------------------ Popup ------------------------

const TABS = { terms: TERMS, privacy: PRIVACY };

let overlay, content, lastFocus, prevOverflow;

function build() {
    overlay = document.createElement('div');
    overlay.className = 'legal-overlay';
    overlay.hidden = true;
    overlay.innerHTML = `
        <div class="legal-panel" role="dialog" aria-modal="true" aria-label="Terms of Service and Privacy Policy">
            <div class="legal-header">
                <div class="legal-tabs" role="tablist">
                    <button class="legal-tab" type="button" role="tab" data-tab="terms">Terms of Service</button>
                    <button class="legal-tab" type="button" role="tab" data-tab="privacy">Privacy Policy</button>
                </div>
                <button class="btn close" type="button" title="Close"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <div class="legal-content"></div>
        </div>
    `;
    document.body.appendChild(overlay);
    content = overlay.querySelector('.legal-content');

    overlay.querySelectorAll('.legal-tab').forEach(btn => btn.addEventListener('click', () => open(btn.dataset.tab)));
    overlay.querySelector('.close').addEventListener('click', close);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); }); // backdrop
}

function open(tab) {
    if (!overlay) build();
    if (overlay.hidden) {
        lastFocus = document.activeElement;
        prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        overlay.hidden = false;
    }

    overlay.querySelectorAll('.legal-tab').forEach(btn => {
        const active = btn.dataset.tab === tab;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', active);
    });
    content.innerHTML = TABS[tab];
    content.scrollTop = 0;
    overlay.querySelector('.legal-tab.active').focus();

    // keep the address bar on this tab so it can be copied and shared
    history.replaceState(null, '', '#' + tab);
}

function close() {
    if (!overlay || overlay.hidden) return;
    overlay.hidden = true;
    document.body.style.overflow = prevOverflow;
    history.replaceState(null, '', location.pathname + location.search);
    lastFocus?.focus?.();
}

function fromHash() {
    const tab = location.hash.slice(1);
    if (Object.hasOwn(TABS, tab)) open(tab);
    else close();
}

// links to #terms / #privacy open the pop-up without adding a history entry
document.addEventListener('click', (e) => {
    const link = e.target.closest?.('a[href="#terms"], a[href="#privacy"]');
    if (!link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    open(link.hash.slice(1));
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay && !overlay.hidden) close();
});

window.addEventListener('hashchange', fromHash);
fromHash();
