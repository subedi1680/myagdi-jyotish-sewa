import{test}from'node:test';import assert from'node:assert/strict';import{validate}from'./validation.js';
const good={name:'Test visitor',phone:'+977 9800000000',email:'visitor@example.com',service:'Birth chart reading'};
test('accepts an enquiry and strips unrecognized fields',()=>{const r=validate({...good,admin:true});assert.ok(r.data);assert.equal(r.data.admin,undefined)});
test('rejects invalid or oversized enquiries',()=>{for(const change of[{email:'bad'},{phone:'abc'},{name:''},{message:'x'.repeat(2001)},{service:'unknown'},{date:'invalid'}])assert.ok(validate({...good,...change}).error)});
