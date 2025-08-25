import { Component,type ChangeEvent,type FormEvent } from 'react';

interface EmailState {
  email: string;
  submittedEmail: string;
}

export default class Ex1 extends Component<object, EmailState> {
  constructor(props: object) {
    super(props);
    this.state = {
      email: '',
      submittedEmail: ''
    };
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ email: e.target.value });
  };

  handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    this.setState({ submittedEmail: this.state.email });
    console.log('Email đã nhập:', this.state.email); 
  };

  render() {
    return (
      <div style={{ padding: '20px', fontFamily: 'Arial' }}>
        <h1>Form</h1>
        <form onSubmit={this.handleSubmit}>
          <label htmlFor="email">Email</label>
          <br />
          <input
            type="email"
            id="email"
            value={this.state.email}
            onChange={this.handleChange}
            placeholder="Nhập email"
            required
            style={{ marginTop: '5px', padding: '5px' }}
          />
          <button type="submit" style={{ marginLeft: '10px' }}>Submit</button>
        </form>
      </div>
    );
  }
}
