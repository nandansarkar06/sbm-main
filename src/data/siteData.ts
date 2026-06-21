import profileImage from '../assets/profile.jpeg';

import adultImage from '../assets/adult.jpg';
import advancedHeartImage from '../assets/advanced heart.jpg';
import ecmoImage from '../assets/ecmo.jpg';
import endoscopicImage from '../assets/endoscopic.jpg';
import minimalImage from '../assets/minimal.jpg';
import pediatricImage from '../assets/pediatric.jpg';
import roboticsImage from '../assets/robotics.jpg';
import thoracicImage from '../assets/thoracic.jpg';
import trachealImage from '../assets/trachel.jpg';
import totalImage from '../assets/total.jpg';
import vascularImage from '../assets/vascular.jpg';
import heartDiseasesBurdenImage from '../assets/heart-diseases-burden.jpg';
import habitsToReduceHeartRiskBy80Image from '../assets/daily-habits.jpg';
import heartAndLungTransplantsFinancialPlanningImage from '../assets/heart-lung.jpg';
import fruitsToAvoidInHeartPatientsImage from '../assets/fruits-to-avoid.jpg';
import awakeCABGImage from '../assets/awake.jpg';
import chocolatesAndHealthImage from '../assets/chocolate.jpg';

export const siteData = {
  clinic: {
    name: "S.B.M. Heart Lung Clinic",
    tagline: "Advanced Cardiothoracic & Vascular Care",
    description:
      "Dr. Sameer Chauhan is a leading Cardiothoracic & Vascular Surgeon (CTVS) specializing in heart, lung, and vascular surgeries. Expert care in cardiac bypass, valve surgery, thoracic procedures & peripheral vascular treatments.",
    phone: "+91-8155091774",
    email: "cardiacsurgeon.spsc@gmail.com",
    address: "Room no 138, First floor 14 & 15, Plot No: 13, beside Raichandani Mall, Ruby Block, Brundavan Colony, Kompally, Hyderabad",
    hours: "Mon - Sat: 10:00 AM - 01:00 PM | 02:30 PM - 05:30 PM",
  },
  doctor: {
    name: "Dr. Sameer Chauhan",
    title: "Consultant Cardiothoracic & Vascular Surgeon",
    qualifications: ["M.Ch. Cardiothoracic Surgery", "DNB (CTVS)"],
    experience: "11+",
    bio: "Dr. Sameer Chauhan is a highly respected cardiothoracic and vascular surgeon with extensive experience in treating a wide range of heart and vascular conditions. Dr. Chauhan is dedicated to providing the highest quality surgical care to his patients, utilizing a patient-centered approach that emphasizes clear communication and shared decision-making. Dr. Sameer Chauhan offers a comprehensive range of cardiothoracic and vascular services, from diagnostic testing to surgical interventions. Our clinic is equipped with state-of-the-art technology, including advanced imaging and minimally invasive surgical equipment, to ensure accurate diagnoses and optimal treatment outcomes. Dr. Chauhan's commitment to excellence is reflected in his impressive track record of successful surgical outcomes and high patient satisfaction rates. He is board-certified in cardiothoracic and vascular surgery and is an active member of several professional organizations, including the Society of Thoracic Surgeons.",
    image: profileImage,
  },
  services: [
    {
      id: 1,
      title: "Adult Cardiac Surgery",
      description:
        "Adult cardiac surgery focuses on the diagnosis and surgical treatment of complex heart conditions in adult patients. Our services include coronary artery bypass grafting (CABG), valve repair and replacement, and aortic surgery.",
      icon: "Heart",
      image: adultImage,
    },
    {
      id: 2,
      title: "Minimal Invasive Cardiac Surgery (MICS)",
      description:
        "Minimally invasive cardiac surgery offers advanced heart care through smaller incisions, less trauma, and faster recovery compared to traditional open-heart procedures. Instead of dividing the breastbone, surgeons use specialized instruments and tiny cameras inserted through small openings in the chest to access the heart with precision and safety.",
      icon: "Stethoscope",
      image: minimalImage,
    },
    {
      id: 3,
      title: "Robotic Cardiac Surgery",
      description:
        "Robotic cardiac surgery is a state-of-the-art, minimally invasive approach to treating complex heart conditions with enhanced precision and control. Using advanced robotic technology, surgeons operate through small incisions between the ribs rather than opening the breastbone.",
      icon: "Cpu",
      image: roboticsImage,
    },
    {
      id: 4,
      title: "Advanced Heart And Lung Therapies",
      description:
        "Heart and lung transplantation is a complex surgical procedure involving the replacement of a patient's diseased heart and/or lungs with healthy organs from a donor. Our transplant team provides comprehensive evaluation, surgery, and lifelong post-transplant care.",
      icon: "HeartPulse",
      image: advancedHeartImage,
    },
    {
      id: 5,
      title: "Total Arterial Revascularization in CABG",
      description:
        "Total arterial revascularization (TAR) in Coronary Artery Bypass Grafting (CABG) is an advanced surgical approach in which only arteries—typically the internal mammary arteries—are used as bypass grafts. This technique offers superior long-term patency and durability compared to vein grafts.",
      icon: "Activity",
      image: totalImage,
    },
    {
      id: 6,
      title: "Endoscopic vein harvesting (EVH) and Endoscopic radial harvesting (ERH)",
      description:
        "EVH/ERH is a minimally invasive technique used during coronary artery bypass grafting (CABG) to obtain healthy veins—typically from the leg—or radial arteries from the forearm through small incisions using an endoscope and specialized instruments.",
      icon: "Wind",
      image: endoscopicImage,
    },
    {
      id: 7,
      title: "ECMO",
      description:
        "Extracorporeal Membrane Oxygenation (ECMO) is a life-support system that provides respiratory and/or cardiac support to patients whose heart and lungs are unable to function adequately. It acts as an artificial heart and lung, allowing these organs to rest and heal.",
      icon: "Zap",
      image: ecmoImage,
    },
    {
      id: 8,
      title: "Thoracic Surgery",
      description:
        "Thoracic surgery specializes in the diagnosis and surgical treatment of conditions affecting the lungs, esophagus, chest wall, and mediastinum. We provide expert care for lung cancer, emphysema, chest trauma, and other thoracic conditions.",
      icon: "ShieldCheck",
      image: thoracicImage,
    },
    {
      id: 9,
      title: "Tracheal Surgery",
      description:
        "Tracheal reconstruction surgery is a specialized procedure designed to repair or rebuild the trachea (wind pipe) when it has been damaged by injury, disease, or previous surgeries. Our team uses advanced techniques to restore airway function.",
      icon: "Wind",
      image: trachealImage,
    },
    {
      id: 10,
      title: "Vascular Surgery",
      description:
        "Vascular surgery focuses on diagnosing and treating conditions that affect the arteries, veins, and lymphatic system. Our services include treatment of aneurysms, peripheral artery disease, carotid artery disease, and varicose veins.",
      icon: "Activity",
      image: vascularImage,
    },
    {
      id: 11,
      title: "Pediatric cardiac surgery",
      description:
        "Pediatric cardiac surgery provides specialized care for infants, children, and adolescents born with or diagnosed with heart conditions. Our team is experienced in treating congenital heart defects, valve disorders, and other pediatric cardiac conditions.",
      icon: "Heart",
      image: pediatricImage,
    },
  ],
  stats: [
    { value: "11+", label: "Years of Experience" },
    { value: "6500+", label: "Satisfied Patients" },
    { value: "98%", label: "Satisfaction Rate" },
    { value: "24/7", label: "Ongoing Support" },
  ],
  testimonials: [
    {
      id: 1,
      name: "Mr Pavan Waghela, Vadodara",
      text: "Adult Cardiac – CABG (Advanced Age) My 82-year-old father needed heart surgery, and we were extremely hesitant because of his age. The team led by Dr Chauhan handled our concerns with so much patience and honesty. They never gave us false hope but reassured us with their experience. After surgery, the attention he received was remarkable—gentle, consistent, and full of warmth. His recovery surprised all of us. Seeing him sit, smile, and talk normally again means everything. We are truly grateful for the compassion and dedication shown.",
      location: "Vadodara",
    },
    {
      id: 2,
      name: "Mrs Anubha Sinha, Patna",
      text: "Adult Cardiac – Valve Replacement (Endoscopic approach) I felt a huge sense of relief when I learned my husband could have his valve surgery done in a minimally invasive way—but what I didn't expect was how smooth and reassuring the entire experience would be. As a young family, we were under a lot of stress, and what really stood out was how approachable and kind everyone was. No question felt too small, and every answer came with patience and reassurance.",
      location: "Patna",
    },
    {
      id: 3,
      name: "Mr Hirabhai Vasava, Bharuch",
      text: "Minimal Invasive – CABG I was diagnosed with a blockage in one of my heart's blood vessels and was advised to choose between stenting and bypass surgery. Being young, the thought of surgery was really worrying. I spoke to a few people and got different opinions, which only added to my confusion. When I met Dr Sameer sir, he suggested a minimal invasive approach, which immediately made things feel less overwhelming. The way he explained everything so clearly gave me a lot of confidence.",
      location: "Bharuch",
    },
    {
      id: 4,
      name: "Mrs Jyoti Parmar, Bhopal",
      text: "Pediatric Cardiac – Tetralogy of Fallot Repair When our baby was diagnosed with a blue baby heart defect, we were shattered. Handing over such a small child for surgery is something no parent is prepared for. But the way Dr Sameer sir and ICU team supported us made a huge difference. They kept us informed, comforted us, and treated our child with incredible tenderness. Today, our little one is playful and active. It feels like a second chance at life.",
      location: "Bhopal",
    },
    {
      id: 5,
      name: "Miss Manali Doijode, Bijapur",
      text: "Robotic Thoracic Surgery – Lobectomy I was advised robotic surgery for my lung problem, which I had never even heard of before. Naturally, I was nervous. But Dr Sameer Chauhan sir took time to explain the technology and its benefits in a way I could understand. The surgery went smoothly, and my recovery was surprisingly quick. What I appreciated most was the constant reassurance—from admission to discharge.",
      location: "Bijapur",
    },
    {
      id: 6,
      name: "Mr Kripashankar S. Patil, Navi Mumbai",
      text: "Heart Failure Management – When I first came in, I could barely walk a few steps without breathlessness. We were told that surgery or transplant was not an option for me because of multiorgan involvement. It was difficult to accept. But the doctor didn't give up—he carefully managed my condition with medicines and regular follow-ups. It's been over two years now. I still have limitations, but I'm living a stable life.",
      location: "Navi Mumbai",
    },
    {
      id: 7,
      name: "Mr Arun Katoch, Vadodara",
      text: "Adult Cardiac – CABG I still remember the day I was told I needed bypass surgery—it felt overwhelming. But from the moment I met Dr Chauhan, there was a sense of calm. He explained everything clearly and never rushed us. The surgery went smoothly, and the post-operative care was excellent. What stood out most was how respectfully and kindly I was treated every single day. Today, I'm walking, working, and feeling like myself again.",
      location: "Vadodara",
    },
  ],
  branches: [
    {
      city: "Pune",
      address: "Dr. DY Patil Hospital, Sant Tukaram Nagar, Pimpri, Pune",
      phone: "+91-8155091774",
      timing: "Mon - Sat: 10:00 AM - 05:30 PM",
    },
    {
      city: "Hyderabad",
      address: "Room no 138, First floor 14 & 15, Plot No: 13, beside Raichandani Mall, Ruby Block, Brundavan Colony, Kompally, Hyderabad",
      phone: "+91-8155091774",
      timing: "Mon - Sat: 10:00 AM - 05:30 PM",
    },
  ],
  social: {
    instagram: "https://www.instagram.com/sbm.heartlungclinic",
    youtube: "https://www.youtube.com/channel/UCWj25Y45kq5QnTh-5TowmwQ",
    linkedin: "https://in.linkedin.com/in/dr-sameer-chauhan-50590b19a",
  },
  blogs: [
    {
      id: 1,
      title: "Heart Diseases Burden in India",
      description:
        "The incidence and prevalence of heart disease in India are among the highest in the world and have been rising steadily over the past few decades.",
      content:
        "Overall Burden\nCardiovascular diseases (CVD) cause about 31% of all deaths in India, making them the leading cause of death in the country.\nThis means roughly 1 out of every 3 deaths in India is due to heart disease.\n\nPrevalence (How Many People Are Affected)\nAbout 11% of Indian adults are estimated to have some form of cardiovascular disease.\nApproximately 1 in 20 Indians lives with heart disease.\n\nMortality Rate\nThe cardiovascular death rate in India is about 272 deaths per 100,000 people, which is higher than the global average of about 235 per 100,000.\n\nAge Distribution\nHeart disease is the leading cause of death in people aged 30 years and older.\nNearly 45% of deaths in the 40–69 year age group are due to cardiovascular disease.\nIndians tend to develop heart disease about 10 years earlier than people in many Western countries.\n\nUrban vs Rural Incidence\nUrban prevalence: about 12%\nRural prevalence: about 6%\nUrban lifestyle factors such as sedentary behavior, stress, obesity, smoking, and diabetes contribute to the higher rates.\n\nGlobal Contribution\nIndia accounts for about 20% of heart attack deaths worldwide, showing the large global impact of heart disease in the country.",
      image: heartDiseasesBurdenImage,
      date: "June 13, 2026",
    },
    {
      id: 2,
      title: "Habits to Reduce Heart Risk by 80%",
      description:
        "Minimally invasive cardiac surgery uses smaller incisions instead of opening the chest, leading to less pain, shorter hospital stays, and faster recovery for eligible patients.",
      content:
        `Heart Disease Prevention: Habits That Could Reduce Risk by 80%
        Most Cardiovascular Disease cases are preventable. Research shows that adopting healthy lifestyle habits can reduce the risk of Coronary Artery Disease and Heart Attack by up to 70–80%. Here are the most effective lifestyle changes.

        1. Eat a Heart-Healthy Diet
        Focus on foods that support heart health:

        Fruits and vegetables
        Whole grains
        Nuts and seeds
        Lean proteins (fish, legumes)
        Healthy oils like Olive Oil
        Limit:
        Fried foods
        Processed foods
        Excess salt and sugar.
        2. Exercise Regularly
        Physical activity strengthens the heart and improves circulation.

        Recommended:
        150 minutes of moderate exercise per week
        Activities like Brisk Walking, cycling, or swimming.
        Even 30 minutes of walking daily significantly lowers heart risk.

        3. Maintain a Healthy Weight
        Excess body weight increases the risk of Obesity, Hypertension, and Type 2 Diabetes, all of which contribute to heart disease.

        4. Quit Smoking and Tobacco
        Smoking damages blood vessels and accelerates Atherosclerosis. Quitting tobacco can significantly reduce heart attack risk within a few years.

        5. Control Blood Pressure
        High blood pressure is a major risk factor for heart disease. Normal BP target: around 120/80 mmHg.

        6. Manage Cholesterol
        High LDL cholesterol can block arteries. Lifestyle changes plus medication (if prescribed) help control cholesterol levels.

        7. Control Blood Sugar
        Managing Type 2 Diabetes through diet, exercise, and medication helps protect blood vessels and the heart.

        8. Reduce Stress
        Chronic stress can increase blood pressure and unhealthy behaviors. Helpful stress-management techniques include:

        Yoga
        Meditation
        Deep breathing.
        9. Get Enough Sleep
        Poor sleep increases the risk of heart disease. Aim for 7–8 hours of quality sleep per night.

        10. Regular Health Checkups
        Routine screening helps detect early problems with:

        Blood pressure
        Cholesterol
        Blood sugar.
        Early treatment prevents complications.

        ✅ Simple Daily Formula for Heart Health
        Eat healthy foods
        Walk 30 minutes daily
        Avoid tobacco
        Maintain healthy weight
        Manage stress and sleep.
        These habits together can reduce heart disease risk by up to 80%.`,
      image: habitsToReduceHeartRiskBy80Image,
      date: "June 13, 2026",
    },
    {
      id: 3,
      title: "Heart & Lung Transplants-Financial planning",
      description:
        "Robotic cardiac surgery combines advanced technology with surgical expertise to perform complex heart procedures with enhanced precision through tiny incisions.",
      content:
        `❤️ Life After Heart & Lung Transplant A Patient Guide to Financial Planning in India
          📌 Why This Booklet Matters A heart or lung transplant can give you a new life, but it also brings lifelong medical and financial responsibilities. This guide will help you and your family understand:

          What costs to expect after transplant
          How to plan financially
          How to avoid treatment interruption
          💰 1. The Journey Does Not End After Surgery Surgery Cost (One-Time)
          Heart transplant: ₹18 – 35 lakh
          Lung transplant: ₹25 – 45 lakh
          Heart-lung transplant: ₹45 – 55 lakh
          👉 But the major expenses begin AFTER discharge.

          💊 2. Lifelong Medicines (Most Important)
          After transplant, your body may reject the new organ. To prevent this, you must take medicines every day for life.

          Monthly Cost:
          ₹10,000 – ₹40,000
          Yearly Cost:
          ₹1.5 – 5 lakh
          These include:
          Anti-rejection medicines
          Steroids
          Infection prevention drugs
          ⚠️ Do NOT stop medicines even for a few days

          👉 This can lead to organ rejection and can be life-threatening.

          🏥 3. Regular Check-Ups & Tests
          Frequent hospital visits are essential.

          First Year (Most Expensive):
          Blood tests, scans, biopsies
          Frequent doctor visits
          👉 Cost: ₹2 – 5 lakh/year

          After First Year:
          ₹1 – 3 lakh/year (lifelong)

          ⚠️ 4. Unexpected Expenses
          Sometimes complications occur:

          Infection
          Organ rejection
          ICU admission
          👉 Extra cost: ₹1 – 10 lakh or more

          👨👩👧 5. Hidden Financial Burden
          Loss of Income:

          You may not be able to work for months
          Some patients cannot return to work
          Family Impact:

          One family member may stop working to care for you
          Travel, food, and stay near hospital
          👉 These indirect costs can be very high.

          📉 6. Real-Life Financial Impact
          Many families face:

          Loss of savings
          Loans or borrowing
          Financial stress
          👉 Some patients stop medicines due to cost, which is very dangerous.

          🧾 7. Insurance & Government Help
          Government Schemes:

          Ayushman Bharat (PM-JAY): Up to ₹5 lakh
          Some state schemes provide additional support
          👉 Covers part of surgery, but lifelong medicines may not be fully covered

          Private Insurance:
          May cover transplant surgery
          Check carefully for:: Limits on coverage, Exclusions, Waiting periods.
          ✅ 8. How You Can Reduce Financial Burden
          Before Transplant:

          Discuss total long-term cost with your doctor
          Arrange financial support (insurance, savings, family support)
          After Transplant:

          Take medicines regularly (avoid complications)
          Ask for generic medicines if available
          Follow doctor’s advice strictly
          👨⚕️ 9. Questions to Ask Your Doctor
          What will be my monthly medicine cost?
          How often will I need follow-ups?
          What complications should I expect?
          Are there cheaper medicine options?
          Is financial counseling available?
          ❤️ 10. Role of Family
          Your family is your strongest support:

          Helps in financial planning
          Ensures medicine compliance
          Provides emotional care
          📌 Final Message
          Transplant gives a second chance at life
          But it requires lifelong commitment
          Financial planning is essential for success
          👉 Never stop treatment due to cost—talk to your doctor for help

          📞 Need Help?
          Contact your hospital team for:

          Financial counseling
          Government schemes
          Support groups
          Stay committed. Stay healthy. Protect your new life. ❤️`,
      image: heartAndLungTransplantsFinancialPlanningImage,
      date: "June 13, 2026",
    },
    {
      id: 4,
      title: "Fruits to Avoid in Heart Patients",
      description:
        "Heart patients can eat most fruits, but some should be limited because of high sugar content or high calories, which may affect weight, blood sugar, or cholesterol—especially in people with Coronary Artery Disease or Type 2 Diabetes.",
      content:
        `Fruits Heart Patients Should Avoid or Limit
          1. Grapes (in large amounts)
          Grape are nutritious but contain high natural sugar (fructose).

          Eating too many can increase blood sugar levels
          Limit: small handful (10–15 grapes).

          2. Mango
          Mango is rich in vitamins but also high in natural sugar and calories.

          Limit: about ½ cup or a few slices occasionally.

          3. Pineapple
          Pineapple contains beneficial enzymes but has a higher glycemic index, meaning it can raise blood sugar quickly.

          Limit: small portion occasionally.

          4. Coconut (especially coconut flesh)
          Coconut contains high saturated fat, which may increase cholesterol if eaten in large amounts.

          Better option: small amounts of coconut or coconut water.

          5. Fruit Juices
          Even juices made from healthy fruits like Orange Juice often contain high sugar and little fiber compared with whole fruits.

          Better choice: eat whole fruits instead of juice.

          ✅ Key Tip for Heart Patients
          Prefer whole fruits instead of juices.
          Limit to 2–3 fruit servings per day.
          Choose fiber-rich fruits like apples, berries, and guava.
          💡 Simple Rule:
          Fruits with very high sugar or saturated fat should be eaten in moderation, but completely avoiding fruits is usually unnecessary.`,
      image: fruitsToAvoidInHeartPatientsImage,
      date: "June 13, 2026",
    },
    {
      id: 5,
      title: "Awake CABG",
      description:
        `What is Awake CABG Surgery?
        Awake CABG (Awake Coronary Artery Bypass Grafting) is a type of heart bypass surgery performed without general anesthesia and without a breathing tube. Instead, the patient remains conscious (or lightly sedated) and breathes on their own.

        Why Choose Awake CABG?
        - Less Intrusive: No breathing tube, no ventilator, and no ICU stay
        - Quicker Recovery: Can return home faster
        - Lower Risk: Reduced risk of complications from anesthesia
        - Better Outcomes: May lead to earlier return to normal activities
        - Cost-Effective: No additional anesthesia or ICU costs 

        How Does Awake CABG Work?
        The surgeon makes a small incision in the chest and inserts a tube called a cannula into the heart. The patient breathes on their own through the cannula, and the surgeon performs the bypass surgery while the patient is awake.

        After Surgery:
        - The patient is monitored closely for the first few hours.
        - The cannula is removed, and the chest is closed with stitches.
        - The patient is transferred to a regular room and allowed to go home the next day. `,
      content:
        `What is Awake CABG Surgery?
        Awake CABG (Awake Coronary Artery Bypass Grafting) is a type of heart bypass surgery performed without general anesthesia and without a breathing tube. Instead, the patient remains conscious (or lightly sedated) and breathes on their own.

        What is CABG?
        CABG (Coronary Artery Bypass Grafting) is a surgery used to treat severe coronary artery disease. Surgeons create a new path for blood to flow around blocked arteries using a graft (usually from the leg, arm, or chest).

        What Makes It “Awake”?
        Awake Coronary Artery Bypass Grafting (Awake CABG) is an advanced heart surgery technique performed without general anesthesia. Unlike traditional coronary bypass surgery, where patients are fully unconscious and placed on a ventilator, Awake CABG is performed under high thoracic epidural or regional anesthesia, allowing the patient to breathe spontaneously throughout the procedure. Coronary Artery Bypass Grafting (CABG) is a surgical treatment for coronary artery disease, a condition caused by blocked or narrowed coronary arteries that reduce blood flow to the heart. During the procedure, a healthy blood vessel—often taken from the chest wall or leg—is used to bypass the blocked artery and restore normal blood flow to the heart muscle. In Awake CABG, patients remain comfortable and pain-free but are not fully sedated. Because there is no need for a breathing tube or mechanical ventilation, this technique can reduce complications related to the lungs and anesthesia. It is particularly beneficial for high-risk patients, including the elderly and those with chronic lung disease. Key advantages of Awake CABG include faster recovery, reduced intensive care stay, lower risk of respiratory complications, less blood transfusion requirement, and shorter hospital stays. Patients often experience quicker mobilization and an overall smoother postoperative course. Awake CABG represents a significant advancement in cardiac surgery, combining surgical precision with enhanced patient safety and comfort. By minimizing the physiological stress of surgery, this innovative approach supports better outcomes and improved quality of care for selected patients.

        Awake CABG (Awake Coronary Artery Bypass Grafting) is especially useful in carefully selected patients where avoiding general anesthesia and mechanical ventilation offers significant advantages.

        Patients Who Benefit Most from Awake CABG
        1. Patients with Severe Lung Disease
        Individuals with COPD, asthma, or advanced chronic lung disease are at higher risk of postoperative respiratory complications when placed on a ventilator. Awake CABG reduces the risk of pneumonia, prolonged ventilation, and respiratory failure.

        2. Elderly Patients
        Older patients are more vulnerable to complications from general anesthesia, including delirium and prolonged recovery. Awake CABG can support faster recovery and reduced ICU stay.

        3. High-Risk or Frail Patients
        Patients with multiple comorbidities such as:

        Diabetes
        Kidney dysfunction
        Poor heart function
        Severe peripheral vascular disease
        These patients may tolerate a less invasive anesthetic approach better.

        4. Patients at High Risk for Ventilator-Associated Complications
        Those with a history of difficult intubation, obesity-related breathing problems, or prior prolonged ventilation may benefit from avoiding general anesthesia.

        5. Patients Requiring Off-Pump CABG
        Awake CABG is typically performed as off-pump CABG (beating-heart surgery), making it suitable for patients where avoiding cardiopulmonary bypass is advantageous.

        Who Is NOT Suitable?
        Awake CABG may not be appropriate for:

        Hemodynamically unstable patients
        Patients requiring emergency surgery
        Individuals unable to cooperate or tolerate being awake
        Complex multi-vessel cases requiring prolonged surgery
        Careful patient selection is essential. A cardiac surgeon and anesthesiologist determine suitability based on overall health, heart function, and surgical complexity.`,
      date: "June 13, 2026",
      image: awakeCABGImage,
    },
    {
      id: 6,
      title: "Chocolates and Health",
      description:
        "Chocolates and Health: What You Need to Know",
      content:
        `Dark Chocolate and Its Health Benefits
Dark Chocolate can have several health benefits when eaten in moderation, mainly because it contains cocoa, which is rich in antioxidants called flavonoids.

Key Health Benefits

❤️ Heart Health
Cocoa flavonoids can help improve blood circulation.
May lower blood pressure slightly.
Can help increase HDL (good cholesterol) and reduce oxidation of LDL cholesterol.
🧠 Brain Function
May improve blood flow to the brain, which can support memory and cognitive function.
Some studies show benefits for focus and mood.
😊 Mood Booster
Dark chocolate contains compounds that stimulate endorphins (feel-good hormones).
Also contains small amounts of serotonin-boosting compounds, which may help reduce stress.
🛡️ Rich in Antioxidants
Dark chocolate is high in polyphenols and flavonoids, which help fight oxidative stress and inflammation.
⚡ Mineral Source
It provides useful minerals such as:

Iron
Magnesium
Copper
Zinc
How Much is Healthy?
For most adults:

20–30 g per day (about 2–3 small squares) is considered safe and beneficial.
Choose the Right Dark Chocolate
Look for:

70–85% cocoa content
Low sugar
Minimal additives
When to Be Careful

Limit intake if you have:
High calorie restrictions
Type 2 Diabetes (choose very low sugar varieties)
Gastroesophageal Reflux Disease (chocolate can trigger reflux in some people)
Quick Tip
Eating a small piece of dark chocolate after meals is better than eating it on an empty stomach to reduce sugar spikes.

Dark chocolate can be heart-friendly and antioxidant-rich, but only when high in cocoa and eaten in moderation.
        `,
      image: chocolatesAndHealthImage,
      date: "June 13, 2026",
    },
  ],
  faqs: [
    {
      question: "What is cardiothoracic and vascular surgery (CTVS), and what types of conditions do you treat?",
      answer: "Cardiothoracic and vascular surgery (CTVS) encompasses surgical procedures involving the heart, lungs, esophagus, and major blood vessels. A CTVS surgeon treats a wide range of conditions, including coronary artery disease (requiring bypass surgery), heart valve problems (requiring valve repair or replacement), aortic aneurysms, lung cancer, and peripheral vascular disease.",
    },
    {
      question: "When should I consider seeing a cardiothoracic and vascular (CTVS) surgeon?",
      answer: "You should consider consulting a CTVS surgeon if you experience symptoms such as chest pain (angina), shortness of breath, leg pain at rest, or have been diagnosed with a heart condition like valve disease or an aortic aneurysm.",
    },
    {
      question: "What are the common risk factors for heart and vascular diseases?",
      answer: "Several factors can increase the risk of developing heart and vascular diseases, including high blood pressure, high cholesterol, smoking, diabetes, obesity, a family history of heart disease, and a sedentary lifestyle.",
    },
    {
      question: "What are the different types of surgical procedures offered in CTVS surgery?",
      answer: "CTVS surgeons perform a variety of procedures, including coronary artery bypass grafting (CABG), valve repair and replacement, aortic aneurysm repair, lung cancer surgery, and minimally invasive cardiac procedures.",
    },
    {
      question: "What is minimally invasive cardiothoracic and vascular surgery, and is it suitable for everyone?",
      answer: "Minimally invasive surgery involves performing procedures through small incisions, often with video camera assistance. It offers benefits like reduced pain, shorter hospital stays, and faster recovery. However, not all patients are candidates—suitability depends on the specific condition and overall health.",
    },
  ],
};
