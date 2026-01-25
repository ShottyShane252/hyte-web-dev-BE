/**
 * Mock data and endpoints for users resource
 */

const users = [
  {
    id: 1,
    username: 'johndoe',
    password: 'password1',
    email: 'johndoe@example.com',
  },
  {
    id: 2,
    username: 'janedoe',
    password: 'password2',
    email: 'janedoe@example.com',
  },
  {
    id: 3,
    username: 'bobsmith',
    password: 'password3',
    email: 'bobsmith@example.com',
  },
];

//TODO: add users endpoints

const getUsers = (req, response) => {
  // ÄLÄ IKINÄ lähetä salasanoja HTTP-vastauksessa
  for (let i = 0; i < users.length; i++) {
    delete users[i].password;
    // kaikki emailit sensuroitu esimerkki
    // users[i].email = 'sensored';
  }
  response.json(users);
};

const getUserById = (req, res) => {
  const userId = Number(req.params.id);

  // find user by id
  const userFound = users.find(user => user.id === userId);

  if (!userFound) {
    return res.status(404).json({error: 'user not found'});
  }

  // ei lähetetetä slasanaa
  delete userFound.password;

  res.json(userFound);
};

const putUserById = (req, res) => {
  const userId = Number(req.params.id);
  const updatedData = req.body;

  const userFound = users.find(user => user.id === userId);

  if (!userFound) {
    return res.status(404).json({error: 'user not found'});
  }

  // update only provided fields
  if (updatedData.username) userFound.username = updatedData.username;
  if (updatedData.email) userFound.email = updatedData.email;
  if (updatedData.password) userFound.password = updatedData.password;

  // never send password back
  delete userFound.password;

  res.json({message: 'user updated', user: userFound});
};

const deleteUserById = (req, res) => {
  const userId = Number(req.params.id);

  const userIndex = users.findIndex(user => user.id === userId);

  if (userIndex === -1) {
    return res.status(404).json({error: 'user not found'});
  }

  users.splice(userIndex, 1);

  res.json({message: 'user deleted'});
};



// TODO: getUserById DONE
// TODO: putUserById DONE
// TODO: deleteUserById DONE

// Käyttäjän lisäys (rekisteröityminen)
const postUser = (pyynto, vastaus) => {
  const newUser = pyynto.body;
  // Uusilla käyttäjillä pitää olla kaikki vaaditut ominaisuudet tai palautetaan virhe
  // itse koodattu erittäin yksinkertainen syötteen validointi
  if (!(newUser.username && newUser.password && newUser.email)) {
    return vastaus.status(400).json({error: 'required fields missing'});
  }

  // HUOM: ÄLÄ ikinä loggaa käyttäjätietoja ensimmäisten pakollisten testien jälkeen!!! (tietosuoja)
  //console.log('registering new user', newUser);
  const newId = users[users.length - 1].id + 1;
  // luodaan uusi objekti, joka sisältää id-ominaisuuden ja kaikki newUserObjektin
  // ominaisuudet ja lisätään users-taulukon loppuun
  users.push({id: newId, ...newUser});
  delete newUser.password;
  console.log('users', users);
  vastaus.status(201).json({message: 'new user added', user_id: newId});
};

const postLogin = (req, res) => {
  const {username, password} = req.body;
  // haetaan käyttäjä-objekti käyttäjän nimen perusteella
  const userFound = users.find(user => username === user.username);
  if (userFound) {
    if (userFound.password === password) {
      delete userFound.password;
      return res.json({message: 'login ok', user: userFound});
    }
    return res.status(403).json({error: 'invalid password'});
  }
  res.status(404).json({error: 'user not found'});
};

export {getUsers, putUserById, getUserById, postUser, postLogin, deleteUserById,};
