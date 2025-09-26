import React, { Component, useEffect } from 'react' 
import './App.css';

export default class ClaimForm extends React.Component {
    state= {showForm: false}
    constructor(props) {
      super(props);
      this.state = {
        firstName: '',
        lastName: '',
        year: 0,
        make: '',
        model: '',
        incidentDate: Date(),
        description: ''
      };
  
      this.handleInputChange = this.handleInputChange.bind(this);
      this.handleSubmit = this.handleSubmit.bind(this);
      JSON.stringify(this.state)
    //   JSON.stringify(this.props)
    }

    handleSubmit(event) {
        
        event.preventDefault();

        if (this.state.FirstName!=='' && this.state.LastName!=='' && this.state.year!==0 && this.state.make!=='' && this.state.model !=='' && this.state.description!==''){
            console.log(this.state.firstName + ' submitted a claim!');
            fetch('/claims',
            {   method: 'POST',
                headers: new Headers({
                    "Content-Type":"application/json"
                }),
                body: JSON.stringify({
                    FirstName: this.state.firstName,
                    LastName: this.state.lastName,
                    year: this.state.year,
                    make: this.state.make,
                    model: this.state.model,
                    incidentDate: this.state.incidentDate,
                    description: this.state.description
                })
            })
        } else {
            console.log("Please fill in all fields of the form")
        }
    }

    handleInputChange(event) {
        const target = event.target;
        const value = target.type === 'checkbox' ? target.checked : target.value;
        const name = target.name;
    
        this.setState({
          [name]: value
        });
    }

    showForm = () => {
        return (
          <div> 
            <form onSubmit={this.handleSubmit}>
            <label> <u>Member Details</u>
            <br />
            <label>
                First Name:
                <input
                name="firstName"
                type="string"
                checked={this.state.firstName}
                onChange={this.handleInputChange} />
            </label>
            <br />
            <label>
                Last name:
                <input
                name="lastName"
                type="string"
                value={this.state.lastName}
                onChange={this.handleInputChange} />
            </label>
            </label>
            <br />
            <br />
            <label> <u>Car Details</u>
                <br />
                <label>
                    Year:
                    <input
                    name="year"
                    type="number"
                    value={this.state.year}
                    onChange={this.handleInputChange} />
                </label>
                <br />
                <label>
                    Make:
                    <input
                    name="make"
                    type="string"
                    value={this.state.make}
                    onChange={this.handleInputChange} />
                </label>
                <br />
                <label>
                    Model:
                    <input
                    name="model"
                    type="string"
                    value={this.state.model}
                    onChange={this.handleInputChange} />
                </label>
            </label>
            <br />
            <br />
            <label> <u>Incident Details</u>
                <br />
                <label>
                    Date of Incident:
                    <input
                    name="date"
                    type="date"
                    value={this.state.date}
                    onChange={this.handleInputChange} />
                </label>
                <br />
                <label>
                    Description:
                    <input
                    name="description"
                    type="string"
                    value={this.state.description}
                    onChange={this.handleInputChange} />
                </label>
            </label>
            <br />
            <br />
            <button
                id="submitButton"
                type="submit">
                Submit Claim
            </button>
            </form>
           </div>
          );
    }

    render() {
      return (
        <div>
            <button id="addClaim"
                onClick={() => this.setState({showForm: true}) } 
                >Add New Claim
            </button>
            {this.state.showForm ? this.showForm() : null}
        </div>
      );
    }
  }