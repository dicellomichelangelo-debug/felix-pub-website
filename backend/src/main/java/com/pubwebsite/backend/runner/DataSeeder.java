package com.pubwebsite.backend.runner;

import com.pubwebsite.backend.entity.Category;
import com.pubwebsite.backend.entity.MenuItem;
import com.pubwebsite.backend.repository.CategoryRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Component
public class DataSeeder implements CommandLineRunner {

    private final CategoryRepository categoryRepository;

    public DataSeeder(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (categoryRepository.count() > 0) {
            return; // database già popolato
        }

        Category panini = category("Panini", "panini", "In aggiunta: ketchup, maionese, salsa barbeque", 1);
        item(panini, "Panino Simpatico", "hamburger, sottiletta, pomodori, lattuga, bacon", "5.00", false);
        item(panini, "Panino Petrania", "porchetta, provola affumicata, cipolla caramellata", "6.00", false);
        item(panini, "Panino Rustico", "salsiccia, piccantino, pecorino, funghetti", "6.00", false);
        item(panini, "Panino Mediterraneo", "tonno, giardiniera, pomodori secchi", "5.00", false);
        item(panini, "Panino Baita", "cotoletta, lattuga, pomodoro, sottiletta", "6.00", false);

        Category fritti = category("Fritti", "fritti", null, 2);
        item(fritti, "Patatine fritte", null, "3.50", false);
        item(fritti, "Patatine con bacon", null, "4.50", false);
        item(fritti, "Patatine con wurstel", null, "4.50", false);
        item(fritti, "Crocchette patate", null, "4.00", false);
        item(fritti, "Nuggets di pollo", "4 pz", "4.00", false);
        item(fritti, "Alette di pollo", "4 pz", "4.00", false);

        Category taglieri = category("Taglieri & Aperitivi", "taglieri-aperitivi", null, 3);
        item(taglieri, "Tagliere salumi e formaggi", "per 2 persone", "9.00", false);
        item(taglieri, "Aperitivo", null, "5.00", false);
        item(taglieri, "Aperitivo completo", null, "9.00", false);

        Category birre = category("Birre", "birre", null, 4);
        item(birre, "Nastro Azzurro", null, "2.00", false);
        item(birre, "Beck's", null, "2.00", false);
        item(birre, "Heineken", null, "2.00", false);
        item(birre, "Ceres", null, "3.00", false);
        item(birre, "Bjorne", null, "3.00", false);
        item(birre, "Guinness", null, "3.00", false);
        item(birre, "Riegele spina", null, "2.50", true);
        item(birre, "Speciali Riegele", null, "4.00", false);

        Category bibite = category("Bibite", "bibite", null, 5);
        item(bibite, "Coca Cola", null, "2.00", false);
        item(bibite, "Fanta", null, "2.00", false);
        item(bibite, "Brasilena", null, "1.50", false);
        item(bibite, "Schweppes", "arancia, limone, pompelmo", "2.00", false);
        item(bibite, "Tonica", null, "2.00", false);
        item(bibite, "Acqua", null, "1.00", false);
        item(bibite, "Gassosa limone", null, "1.50", false);

        // cascade ALL: salvando le categorie si salvano anche i prodotti
        categoryRepository.saveAll(java.util.List.of(panini, fritti, taglieri, birre, bibite));
    }

    private Category category(String name, String slug, String note, int order) {
        Category c = new Category();
        c.setName(name);
        c.setSlug(slug);
        c.setNote(note);
        c.setDisplayOrder(order);
        return c;
    }

    private void item(Category category, String name, String description, String price, boolean onTap) {
        MenuItem i = new MenuItem();
        i.setName(name);
        i.setDescription(description);
        i.setPrice(new BigDecimal(price));
        i.setOnTap(onTap);
        i.setDisplayOrder(category.getItems().size() + 1);
        i.setCategory(category);
        category.getItems().add(i);
    }
}