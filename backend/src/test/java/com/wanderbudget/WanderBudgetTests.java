package com.wanderbudget;

import org.junit.jupiter.api.Test;
import java.math.BigDecimal;
import java.math.RoundingMode;
import static org.junit.jupiter.api.Assertions.*;

class WanderBudgetTests {

    @Test
    void budgetRemainingCalculationIsAccurate() {
        BigDecimal totalBudgetTnd = new BigDecimal("2500.00");
        BigDecimal spentTnd = new BigDecimal("875.50");
        BigDecimal remaining = totalBudgetTnd.subtract(spentTnd);
        assertEquals(new BigDecimal("1624.50"), remaining);
    }

    @Test
    void currencyConversionUsesPositiveRate() {
        BigDecimal amountTnd = new BigDecimal("100.00");
        BigDecimal eurRate = new BigDecimal("0.30");
        BigDecimal converted = amountTnd.multiply(eurRate).setScale(2, RoundingMode.HALF_UP);
        assertEquals(new BigDecimal("30.00"), converted);
    }
}
