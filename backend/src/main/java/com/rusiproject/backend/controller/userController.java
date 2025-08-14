package com.rusiproject.backend.controller;

import com.rusiproject.backend.exceptions.UserNotFoundException;
import com.rusiproject.backend.model.User;
import com.rusiproject.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("http://localhost:5173")
public class userController {
    @Autowired
    private UserRepository userRepository;

    @PostMapping("/user")
        User newUser(@RequestBody User newUser){
        return userRepository.save(newUser);
    }

    @GetMapping("/getusers")
    public List<User> getusers(){
        return  userRepository.findAll();
    }
    @DeleteMapping("/{id}")
    public String deleteuser(@PathVariable Long id){
        if(!userRepository.existsById(id)){
            throw new UserNotFoundException(id);
        }
        else {
            userRepository.deleteById(id);
            return "user with" +id+ "deleted successfully";
        }
    }
    @GetMapping("/user/{id}")
    public User findById(@PathVariable Long id){
        return userRepository.findById(id)
                .orElseThrow(()->new UserNotFoundException(id));
    }
    @PutMapping("/users/update/{id}")
    public User updateUser(@RequestBody User newUser, @PathVariable Long id){
        return userRepository.findById(id)
                .map(user->{
                    user.setName(newUser.getName());
                    user.setUsername(newUser.getUsername());
                    user.setEmail(newUser.getEmail());
                    return userRepository.save(user);
                })
                .orElseThrow(()-> new UserNotFoundException(id));
    }

}
