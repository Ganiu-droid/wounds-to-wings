exports.handler = async function (event) {
  const data = JSON.parse(event.body);
  const { user } = data;

  // Grab the activation code sent from your HTML form
  const submittedCode = user.user_metadata?.activation_code;
  const validCode = process.env.ACTIVATION_CODE;

  // Block signup if the code does not match
  if (!submittedCode || submittedCode !== validCode) {
    return {
      statusCode: 400,
      body: JSON.stringify({ msg: "Invalid or missing activation code." }),
    };
  }

  // Allow signup if the code is valid
  return {
    statusCode: 200,
    body: JSON.stringify({
      app_metadata: {
        roles: ["member"],
      },
    }),
  };
};
