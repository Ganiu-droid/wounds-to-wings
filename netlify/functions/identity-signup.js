exports.handler = async (event) => {
  try {
    // Parse the signup request sent by Netlify Identity
    const payload = JSON.parse(event.body);
    const { user } = payload;

    // Grab the activation code the student typed into the form
    const submittedCode = (
      user?.user_metadata?.activation_code || ""
    ).trim().toUpperCase();

    // Read the secret activation code from your Netlify Environment Variable
    const validCode = (process.env.SST881419 || "").trim().toUpperCase();

    // Check if the environment variable is configured
    if (!validCode) {
      return {
        statusCode: 500,
        body: JSON.stringify({
          error: "Server configuration error. Contact 08137450840."
        }),
      };
    }

    // Verify the student's code against your secret code
    if (submittedCode !== validCode) {
      return {
        statusCode: 403,
        body: JSON.stringify({
          error: "Invalid Activation Code! Call/WhatsApp The Science Square Tutorials (08137450840) to get your code."
        }),
      };
    }

    // Code is VALID — allow signup and assign the "student" role
    return {
      statusCode: 200,
      body: JSON.stringify({
        app_metadata: {
          roles: ["student"],
          activated: true,
        },
        user_metadata: {
          ...user.user_metadata,
          // Clear the code from metadata after verification for extra cleanliness
          activation_code: undefined,
        },
      }),
    };
  } catch (err) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "Invalid signup request." }),
    };
  }
};