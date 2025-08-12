import React from "react";
class App extends React.Component{
  constructor(props){
    super(props);
    this.state = { myerr: {} };
  }
  dovalidation() {
    var isValid = true 
    var temperr = {}
    const {txt1 ,txt2 , txt3, txt4, txt5, txt6, txt7, txt8} = this.state 
    if (!txt1) { 
      isValid = false
      temperr.txt1 = "enter name"

    }
         if (!txt2) { 
      isValid = false
      temperr.txt2 = "enter phone"

    }
    if (!txt3) {
      isValid = false
      temperr.txt3 = "enter email"
    }
    if (!txt4) {
      isValid = false
      temperr.txt4 = "select gender"
    }
    if (!txt5) {
      isValid = false
      temperr.txt5 = "select semester"
    }
    if (!txt6) {
      isValid = false
      temperr.txt6 = "enter message"
    }
    if (!txt7) {
      isValid = false
      temperr.txt7 = "enter password"
    }
    if (!txt8) {
      isValid = false
      temperr.txt8 = "confirm password"
    }
      if (txt7 && txt8 && txt7 !== txt8) {
      isValid = false;
      temperr.txt8 = "Passwords do not match";
    }


    this.setState({myerr: temperr})
    return isValid

  
};
dosum() {
  if (this.dovalidation()) {
    this.setState({
      ans: "Tamru form bharay gayu che",
      submittedData: {
        name: this.state.txt1,
        phone: this.state.txt2,
        email: this.state.txt3,
          gender: this.state.txt4,
          semester: this.state.txt5,
          message: this.state.txt6,
          password: this.state.txt7, 
          },
       });
      } else {
      this.setState({ ans: "Form sarkhu bharo", submittedData: null });
    }
}


render() {
  return (
    
    <>
    name : <input type='txt1' onChange={(e) => this.setState({ txt1: e.target.value})}/>
    <p style={{ color: 'red' }}>{this.state.myerr.txt1}</p>
    <br />
    phone : <input type='txt2' onChange={(e) => this.setState({ txt2: e.target.value})}/>
    <p style={{color:'red'}}>{this.state.myerr.txt2}</p>
    <br />
    email : <input type='txt3' onChange={(e) => this.setState({ txt3: e.target.value})}/>
    <p style={{color:'red'}}>{this.state.myerr.txt3}</p>
    <br />
    gender : <div>
      <input type='radio' name='gender' value='male' onChange={(e) => this.setState({ txt4: e.target.value})}/> Male
      <input type='radio' name='gender' value='female' onChange={(e) => this.setState({ txt4: e.target.value})}/> Female
    </div>
    <p style={{color:'red'}}>{this.state.myerr.txt4}</p>
    <br />
    semester : <div>
      <select onChange={(e) => this.setState({ txt5: e.target.value})}>
        <option value='select'>Select Semester</option>
        <option value='sem1'>1</option>
        <option value='sem2'>2</option>
        <option value='sem3'>3</option>
        <option value='sem4'>4</option>
        <option value='sem5'>5</option>
        <option value='sem6'>6</option>
      </select>
    </div>
    
    <p style={{color:'red'}}>{this.state.myerr.txt5}</p>
    <br />
    message : <textarea onChange={(e) => this.setState({ txt6: e.target.value})}></textarea>
    <p style={{color:'red'}}>{this.state.myerr.txt6}</p>
    <br />
    password : <input type='password' onChange={(e) => this.setState({ txt7: e.target.value})}/>
    <p style={{color:'red'}}>{this.state.myerr.txt7}</p>
    <br />
    confirm password : <input type='password' onChange={(e) => this.setState({ txt8: e.target.value})}/>
    <p style={{color:'red'}}>{this.state.myerr.txt8}</p>
    <br />
    <input type = 'button' value="sum" onClick={this.dosum.bind(this)} />
    <br />
    {this.state.ans}
    {this.state.submittedData && (
  <div style={{ marginTop: '20px' }}>
    <h3>Submitted Data:</h3>
    <p><strong>Name:</strong> {this.state.submittedData.name}</p>
    <p><strong>Phone:</strong> {this.state.submittedData.phone}</p>
    <p><strong>Email:</strong> {this.state.submittedData.email}</p>
    <p><strong>Gender:</strong> {this.state.submittedData.gender}</p>
    <p><strong>Semester:</strong> {this.state.submittedData.semester}</p>
    <p><strong>Message:</strong> {this.state.submittedData.message}</p>
    <p><strong>Password:</strong> {this.state.submittedData.password}</p>
  </div>
)}
  
    </>
    
  );
}


}

export default App;
