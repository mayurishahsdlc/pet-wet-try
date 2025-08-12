export const getDefaultTreatmentContent = () => {
    const prophylaxisLines = [
        'Vaccination with ${petName} ${vaccinationStatus} Next vaccination should take place on ${vaccinationDate}.',
        'Therapeutical deworming ${dewormingStatus} Last deworming took place ${month} months ago.',
        'Therapeutical ectoparasite treatment ${ectoparasiteStatus} Last ectoparasite treatment took place ${month} months ago.',
        'Nail clipping ${nailClippingStatus} today.',
        'Anal glands treatment ${analGlandsStatus} today.',
        'Patient is an ${isOutDoorPet}',
    ];

    const feedingLines = [
        'Pet is fed with dry food (especially with ${dryFood}) since ${date}.',
        'Pet is fed with wet food (especially with ${wetFood}).',
        'Pet is fed with BARF (especially with ${barf}).',
        'Pet receives treats/snacks (especially ${treats}).',
        'Pet has individual dietary requirements ${dietaryRequirements}.',
    ];

    const symptomsLines = [
        '<b>Cardio Vascular System:</b>',
        'Weight loss',
        'Cough',
        'Fainting spells',
        '<b>Oral Cavity:</b>',
        'Bad breath',
        'Bleeding in the mouth',
        '<b>Respiratory System:</b>',
        'Shortness of breath',
        'Cough',
        '<b>Eyes:</b>',
        'Redness',
    ];

    const previousDiseases = [
        '<b>Respiratory System:</b>',
        'Kernel Cough',
        'Pneumonia',
        'Asthma',
        '<b>Cardiovascular System:</b>',
        'PDA',
        '<b>Oral Cavity:</b>',
        'Dental Calculus',
        'Dental Disease (FORL)',
        '<b>Gastro Intestinal Tract:</b>',
        'Obesity',
        'Allergies',
    ];

    const generalExaminationLines = [
        '<b>Vital Parameters:</b>',
        'Body temperature is "23" °C. Pulse is "43" bpm. Respiratory Rate is "45" bpm. Capillary filling time is "65" sec. The mucous membranes are pink /pale /white /cyanotic /icteric. The lymph nodes are inconspicuous.'
    ];

    const furtherExamination = [
        '<b>Further Examinations:</b>',
        'Imaging diagnostics: Urethroscopy, Colonoscopy, X-Ray: Dental, X-Ray: Pelvis & Hip, X-Ray: Spine, X-Ray: Abdomen, CT, Neurology & Other Ultrasound. ' +
        'Laboratory: Other: Hematology, Biochemistry. ' +
        'Special examination: Ophthalmology consultation, dermatology tests.',
    ];

    const diagnosisProcessLines = [
        '<b>Diagnosis Summary:</b>',
        'Suspected Diagnosis: Gastrointestinal infection based on vomiting, diarrhea, and abnormal ultrasound findings.',
        'Differential Diagnosis: Pancreatitis, food intolerance, intestinal parasites.',
        'Final Diagnosis: Acute gastroenteritis confirmed through lab tests and clinical observation.',
        '<b>Additional Notes:</b>',
        'The patient responded well to supportive treatment. Monitor hydration and follow-up recommended in 5 days.',
    ];

    const medicationPlanLines = [
        '<b>Medication Plan:</b>',
        'Indication: Fever — ACTEAOTO, 3 pills, 2 times per week, from 2025-07-02 to 2025-07-25. Administer 20 minutes before and after feeding. Total: 222 pills given.',
        'Indication: Thyroid — ANTRIFLOX, 5 pieces, 5 times per day, from 2025-07-30 to 2025-07-31. Administer 30 minutes before and 10 minutes after feeding. Total: 66 pieces given.',
        'Indication: Deworming — ACTEAORAL, 3 pieces, 2 times daily.',
    ];

    const regularTreatmentReminderLines = [
        '<b>Regular Treatment Reminders:</b>',
        '<u>Treatment 1: Vaccination</u><br>' +
        'Subtypes: Feline Leukemia (FeLV), Feline Panleukopenia, Feline Upper Respiratory Disease (Herpesvirus & Calicivirus)<br>' +
        'Frequency: every 1st week<br>' +
        'Start Date: 09.07.2025<br>' +
        'End Date: 22.01.2027',
        '<u>Treatment 2: Emptying Anal Glands</u><br>' +
        'Subtypes: Rabies, Feline Leukemia (FeLV), Bordetella bronchiseptica, Feline Upper Respiratory Disease (Herpesvirus & Calicivirus)<br>' +
        'Frequency: every 1st week<br>' +
        'Start Date: 01.08.2025<br>' +
        'End Date: 29.07.2027',
    ];

    const surgeryLines = [
        '<b>Surgery Pre-consultation:</b>',
        'Customer was informed about further examinations during the anaesthesia.',
        'Customer was informed about risks during and after anaesthesia.',
        'Customer was informed about pricing: 34443.',
        'Customer was informed to be sober.',
        'Pet is aggressive.',

        '<b>Surgery:</b>',
        'Soft tissue surgery, Orthopaedic surgery, Tumor surgery, Dental surgery/cleaning.',
        'Dental X-Ray necessary.',
        'Missing Teeth / Abnormalities: 107, 206, 305.',
        'Teeth Extracted Today: 101, 308.',

        '<b>Dental Surgery/Cleaning:</b>',
        'Preoperative Preparation: Clinical Examination - Stable general condition / Critical condition / No abnormalities / Difficult to breathe.',
        'Sedation: Diazepam IV.',
        'Induction: Propofol IV. Maintenance: Isoflurane inhalation.',
        'Monitoring: ECG, Pulse oximeter, Capnography, Body temperature recording.',

        '<b>Personnel:</b>',
        'Surgeon/s: (...), Assistants: (...), Anesthesia protocol assistant: (...).',

        '<b>Surgical Procedure:</b>',
        'Tooth restoration, Tooth cleaning, Removal of (...) teeth.',
        'Comment on tooth (...), Comment on gum (...), Gums were sutured with (...).',

        '<b>Postoperative Phase:</b>',
        'Monitoring until full awakening. Partly in the recovery box.',
        'Discharge in an ambulatory and stable condition.',

        '<b>Post-operative Care:</b>',
        'Offer soft food for the first 3 days.',
        'Do not remove collar for the next 3/5/7/10 days.',
        'Come for a check-up in 3/5/7/10 days or no check-up needed.',

        '<b>Dental X-ray:</b>',
        'Dental X-ray is necessary and was proposed/done.',

        '<b>Surgery Protocol:</b>',
        'Time: 2025-07-24T17:43 — ECG: 234 bpm, Respiratory Rate: 234 rpm, Oxygen Saturation: 324%, Capnography: 343%, Temp: 34°C, Anaesthesia level: 34%.',
        'Time: 2025-10-16T20:47 — ECG: 23 bpm, Respiratory Rate: 33 rpm, Oxygen Saturation: 32%, Capnography: 32%, Temp: 32°C, Anaesthesia level: 22%.'
    ];

    const healthRecommendationLines = [
        'Additional Diet Notes: Consider a hypoallergenic diet due to recurring digestive upset. Avoid chicken and grains for 4 weeks and reassess.',
        'Additional Exercise Notes: Gradually increase daily walks to 30 minutes twice a day. Avoid high-impact activity due to recent joint surgery.',
        'Additional Supplement Notes: Recommend starting omega-3 fatty acid supplements to support skin and coat health.',
        'Additional Behavioral Notes: Signs of separation anxiety observed. Begin short alone-time training sessions and consult a behaviorist if no improvement in 2 weeks.',
        'Additional Grooming Notes: Due to long hair matting, schedule grooming every 4–6 weeks. Use a detangling spray during home brushing.',
        'Additional Notes: Ensure fresh water is always available. Monitor for any signs of vomiting or diarrhea after dietary change.',
        'Imaging Diagnostics: X-Ray – Thorax showed no abnormalities; abdominal ultrasound suggested mild hepatic enlargement.',
        'Laboratory: Blood exam indicates mild anemia. Stool exam negative for parasites. Serology pending for tick-borne diseases.',
        'Special Examination: Neurology – reflexes normal, slight hind limb weakness. Ophthalmology – early signs of lenticular sclerosis observed.',

        'Diagnosis Process',
        'Suspected Diagnosis: Early-stage osteoarthritis based on lameness and joint palpation findings.',
        'Differential Diagnosis: Hip dysplasia, cruciate ligament strain.',
        'Final Diagnosis: Confirmed osteoarthritis through X-ray and clinical signs.',
        'Additional Notes: Start joint-support diet, initiate carprofen therapy, and re-evaluate after 4 weeks. Consider laser therapy as adjunct if pain persists.',
    ];


return {
    anamnesisTexts: {
      prophylaxis: prophylaxisLines,
      feeding: feedingLines,
      symptoms: symptomsLines,
      previousDisease: previousDiseases,
    },
    diagnosisTexts: {
      generalExamination: generalExaminationLines,
      furtherExamination: furtherExamination,
      diagnosis: diagnosisProcessLines,
    },
    treatmentTexts: {
      medicationPlan: medicationPlanLines,
      regularAppointments: regularTreatmentReminderLines,
      surgery: surgeryLines,
      healthRecommendation: healthRecommendationLines,
    },
};
}

    // const allLines = [
    //     ...prophylaxisLines,
    //     ...feedingLines,
    //     ...symptomsLines,
    //     ...previousDiseases,
    //     ...generalExaminationLines,
    //     ...furtherExamination,
    //     ...diagnosisProcessLines,
    //     ...medicationPlanLines,
    //     ...regularTreatmentReminderLines,
    //     ...surgeryLines,
    //     ...healthRecommendationLines,
    // ];

    // return allLines.map(line => `<p>${line}</p>`).join('');