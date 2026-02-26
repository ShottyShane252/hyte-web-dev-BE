import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import {
  addUser,
  findUserByUsername,
  listAllUsers,
  // getUserById,
  updateUserById,
  // deleteUserById
  } from '../models/user-model.js';

// TODO: lisää tietokantafunktiot user modeliin
// ja käytä niitä täällä

// TODO: getUserById
// TODO: putUserById
// TODO: deleteUserById


const getUsers = async (req, response) => {
  const users = await listAllUsers();
  response.json(users);
};


// Käyttäjän lisäys (rekisteröityminen)
const postUser = async (pyynto, vastaus) => {
  const newUser = pyynto.body;
  // Uusilla käyttäjillä pitää olla kaikki vaaditut ominaisuudet tai palautetaan virhe
  // itse koodattu erittäin yksinkertainen syötteen validointi
  if (!(newUser.username && newUser.password && newUser.email)) {
    return vastaus.status(400).json({error: 'required fields missing'});
  }
  // HUOM: ÄLÄ ikinä loggaa käyttäjätietoja ensimmäisten pakollisten testien jälkeen!!! (tietosuoja)
  //console.log('registering new user', newUser);

  // Lasketaan salasanasta tiiviste (hash)
  const hash = await bcrypt.hash(newUser.password, 10);
  //console.log('salasanatiiviste:', hash);
  // Korvataan selväkielinen salasana tiivisteellä ennen kantaan tallennusta
  newUser.password = hash;
  const newUserId = await addUser(newUser);
  vastaus.status(201).json({message: 'new user added', user_id: newUserId});
};

// Tietokantaversio valmis
const postLogin = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'username and password required' });
  }

  const user = await findUserByUsername(username);

  if (!user) {
    return res.status(401).json({ error: 'invalid credentials' });
  }

  const passwordMatch = await bcrypt.compare(password, user.password);

  if (!passwordMatch) {
    return res.status(401).json({ error: 'invalid credentials' });
  }

  delete user.password;

  const token = jwt.sign(
    {
      user_id: user.user_id,
      username: user.username,
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
  );

  return res.json({
    message: 'login ok',
    user,
    token
  });
};

// Get user information stored inside token
const getMe = (req, res) => {
  res.json(req.user);
};

const putUser = async (req, res) => {
  if (req.user.user_id !== Number(req.params.id)) {
    return res.status(403).json({error: 'forbidden'});
  }

  const affectedRows = await updateUserById(req.params.id, req.body);
  if (affectedRows > 0) {
    res.json({message: 'user updated'});
  } else {
    res.status(404).json({message: 'user not found'});
  }
};

export {getUsers, postUser, postLogin, getMe, putUser};
