package com.example.whackamole.controller;

import com.example.whackamole.model.Score;
import com.example.whackamole.repository.ScoreRepository;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
public class GameController {

    private final ScoreRepository repo;

    public GameController(ScoreRepository repo) {
        this.repo = repo;
    }

    @GetMapping("/")
    public String home(Model model) {
        model.addAttribute("scores", repo.findAll());
        return "index";
    }

    @PostMapping("/saveScore")
    @ResponseBody
    public String saveScore(@RequestParam String username,
                            @RequestParam int score) {

        repo.save(new Score(username, score));
        return "saved";
    }
}