import bcrypt from "bcrypt";

const Encoder = {
  encode: async (password) => {
    return await bcrypt.hash(password, 10);
  },
  compare: async (password, hash) => {
    return await bcrypt.compare(password, hash);
  },
};

export default Encoder;
