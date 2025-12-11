import toast from "react-hot-toast";

const validateUsername = (username) => {
  const regex = /^[a-zA-Z\d_]{4,16}$/;
  const result = regex.test(username);
  return result;
};

const validatePassword = (password) => {
  const regex = /^.{4,20}$/;
  const result = regex.test(password);
  return result;
};

const validateFrom = (username, password) => {
  const usernameResult = validateUsername(username);
  const passwordResult = validatePassword(password);

  if (usernameResult && passwordResult) {
    toast.success("successFully Login");
    return true;
  } else if (!usernameResult) {
    toast.error("Username is not valid!");
  } else if (!passwordResult) {
    toast.error("Password must between 4 and 20 charecters!");
  }
};

export default validateFrom;
