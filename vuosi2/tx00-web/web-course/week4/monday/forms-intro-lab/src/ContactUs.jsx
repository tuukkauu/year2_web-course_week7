import { useState } from 'react';

function ContactUs() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneType, setPhoneType] = useState('');
  const [comments, setComments] = useState('');

  const onSubmit = e => {
    // Prevent the default form behavior so the page doesn't reload.
    e.preventDefault();

    const contactUsInformation = {
        name,
        email,
        phone,
        phoneType,
        comments,
        submittedOn: new Date()
      };
  
      console.log(contactUsInformation);

      // Reset the form state.
        setName('');
        setEmail('');
        setPhone('');
        setPhoneType('');
        setComments('');
        };

  return (
    <div>
      <h2>Contact Us</h2>
      <form onSubmit={onSubmit}>
        <div>
          <label htmlFor='name'>Name:</label>
          <input
            id='name'
            name='name'
            type='text'
            onChange={e => setName(e.target.value)}
            value={name}
          />

          <label htmlFor='phone'>Phone:</label>
          <input
            id='phone'
            name='phone'
            type='text'
            onChange={e => setPhone(e.target.value)}
            value={phone}
          />

          <label htmlFor='phoneType'>Phone Type:</label>
          <select
            id='phoneType'
            name='phoneType'
            onChange={e => setPhoneType(e.target.value)}
            value={phoneType}
          >
            <option value='' disabled>
              Select a phone type...
            </option>
            <option>Home</option>
            <option>Work</option>
            <option>Mobile</option>
          </select>
            <label htmlFor='email'>Email:</label>
            <input
                id='email'
                name='email'
                type='email'
                onChange={e => setEmail(e.target.value)}
                value={email}
            />
          <div>
            <label htmlFor='comments'>Comments:</label>
            <textarea
                id='comments'
                name='comments'
                onChange={e => setComments(e.target.value)}
                value={comments}
            />
          </div>
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default ContactUs;
