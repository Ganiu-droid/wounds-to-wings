exports.handler = async (event) => {
  try {
    const payload = JSON.parse(event.body || "{}");
    const user = payload.user || {};
    const submittedCode = String(user.user_metadata?.activation_code || "")
      .trim()
      .toUpperCase();
    const validCode = String(process.env.SST881419 || "")
      .trim()
      .toUpperCase();

    if (!validCode) {
      return {
        statusCode: 500,
        body: JSON.stringify({
          error: "Activation check is not configured. Contact 08137450840.",
        }),
      };
    }

    if (submittedCode !== validCode) {
      return {
        statusCode: 403,
        body: JSON.stringify({
          error:
            "Invalid activation code. Contact The Science Square Tutorials on 08137450840.",
        }),
      };
    }

    const cleanMetadata = { ...(user.user_metadata || {}) };
    delete cleanMetadata.activation_code;

    return {
      statusCode: 200,
      body: JSON.stringify({
        app_metadata: {
          roles: ["student"],
          activated: true,
        },
        user_metadata: cleanMetadata,
      }),
    };
  } catch (err) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "Invalid signup payload." }),
    };
  }
};