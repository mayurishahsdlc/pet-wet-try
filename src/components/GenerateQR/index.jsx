import React, { useState } from 'react';
import Separator from '../Seperator';
import { apiPOST } from '../../utils/apiHelper';

const GenerateQR = ({ openScanModal, setOpenScanModal }) => {
  const [imageUrl, setImageUrl] = useState(null);

  const handleGenerate = async () => {
    try {
      const response = await apiPOST(`vet/generate-qr?url=682ed07cbec5b7cc880c0ffe`);
      if (response.status === 200 || response.status === 201) {
        setImageUrl(response?.data?.data);
      }
    } catch (error) {
      console.error("Error generating QR code:", error.message);
    }
  };

  const handlePrint = () => {
    const imgWindow = window.open('', '_blank', 'width=600,height=600');
    if (imgWindow) {
      imgWindow.document.write(`
        <html>
          <head>
            <title>Print QR</title>
            <style>
              body {
                display: flex;
                align-items: center;
                justify-content: center;
                height: 100vh;
                margin: 0;
              }
              img {
                width: 300px;
                height: 300px;
              }
            </style>
          </head>
          <body>
            <img src="${imageUrl}" id="qrImage" />
            <script>
              window.onload = function() {
                const interval = setInterval(() => {
                  if (document.readyState === 'complete') {
                    clearInterval(interval);
                    window.print();
                    window.onafterprint = function() {
                      window.close();
                    };
                  }
                }, 100);
              };
            </script>
          </body>
        </html>
      `);
      imgWindow.document.close();

      // Close modal after short delay
      setTimeout(() => {
        setOpenScanModal(false);
        setImageUrl(null);
      }, 500); // Allow a moment for print to start before closing modal
    }
  };

  const handleClose = () => {
    setOpenScanModal(false);
    setImageUrl(null);
  };

  return (
    <>
      {openScanModal && (
        <div className="fixed inset-0 z-999999 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-lg text-center relative">
            <button
              onClick={handleClose}
              className="absolute top-2 right-3 text-gray-500 hover:text-black text-xl font-bold"
            >
              &times;
            </button>

            <h2 className="text-xl font-semibold mb-4">Generate QR code</h2>

            {!imageUrl ? (
              <button
                onClick={handleGenerate}
                className="bg-gray-800 hover:bg-primaryDark text-white font-semibold py-2 px-4 rounded-xl"
              >
                Generate
              </button>
            ) : (
              <>
                <img
                  src={imageUrl}
                  alt="Generated QR"
                  className="my-4 rounded-lg shadow-md w-full"
                />
                <button
                  onClick={handlePrint}
                  className="bg-gray-800 hover:bg-gray-900 text-white font-semibold py-2 px-4 rounded-xl"
                >
                  Print
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <Separator />
    </>
  );
};

export default GenerateQR;


// How do you approach working with a team that has different personalities and working styles?

// When working with a team that has different personalities and working styles, I prioritize understanding each member's strengths and preferences. I take the time to learn about their backgrounds and how they like to collaborate. By fostering open communication and adapting my approach to accommodate different styles, I promote a more inclusive environment. This not only enhances collaboration but also builds trust among team members, leading to a more effective and harmonious team dynamic.

// What strategies do you use to communicate effectively with colleagues who may not share your perspective?
//ans1- I employ active listening and empathy to understand my colleagues' viewpoints. I ask clarifying questions to ensure I grasp their perspective fully. When presenting my own ideas, I focus on data and evidence to support my arguments, while remaining open to feedback. By creating a respectful dialogue, I encourage collaboration and find common ground, even when our perspectives differ. 
 
// Answer 2:- To communicate effectively with colleagues who have differing perspectives, I first seek to understand their viewpoint. I ask questions to grasp their context and reasoning. Once I have a clear understanding, I communicate my ideas clearly and concisely, ensuring that I relate my points back to their concerns. This approach fosters mutual understanding and collaboration.

// Describe how you handle conflicts in a team setting. What steps do you take to resolve them
//ans1- When conflicts arise in a team setting, I first focus on understanding the root cause of the disagreement. I encourage open dialogue among team members to express their concerns and perspectives. I facilitate a discussion where everyone can share their viewpoints without interruption. Once all sides are heard, I work with the team to identify common goals and find a compromise that addresses the underlying issues. If necessary, I involve a neutral third party to mediate the discussion and help reach a resolution.    


//Can you describe a time when you faced a significant challenge in a team project? What was the situation, what actions did you take, and what was the outcome?
//ans1- In a recent team project, we faced a significant challenge when a key team member unexpectedly left the project. This created a gap in our workflow and caused delays. To address this, I organized an emergency meeting to assess the situation and redistribute tasks among the remaining team members. We prioritized critical tasks and set clear deadlines. I also took on additional responsibilities to ensure we stayed on track. As a result, we successfully completed the project on time, and the team emerged stronger through improved collaboration and communication.


//: Your team is facing a sudden change in project direction due to client feedback. Some team members are resistant to this change. How would you facilitate a discussion to help your team adapt to this new direction
//Ans :- In my current role, I've encountered similar challenges frequently. To facilitate a discussion about the project direction change, I would first ensure everyone understands the reasons behind the shift. I would identify team members who are open to embracing the change and assign them to lead specific tasks related to it, while others continue with their existing responsibilities. If anyone struggles with the new direction, I would break the changes down into smaller, manageable tasks to help them grasp the adjustments better. Throughout this process, I would offer support and encourage open communication. If needed, we can also involve stakeholders to address concerns. This approach fosters trust, boosts morale, and enhances collaboration within the team.

//You overhear a colleague discussing confidential company information in a public space. What steps would you take to address this situation while ensuring the integrity of the information and maintaining your colleague's trust?
// ans :- In this situation, I would first speak to my colleague in a private setting to discuss what information was shared. I would express my concerns about the potential repercussions of sharing confidential information in public. It's important to emphasize the impact this could have on the company and our teamwork. I would encourage them to be more cautious in the future, ensuring that they understand the importance of confidentiality while also maintaining a respectful dialogue.