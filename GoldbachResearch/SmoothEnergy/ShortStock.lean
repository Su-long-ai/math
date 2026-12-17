module

public import GoldbachResearch.SmoothEnergy.Primitive

public section

noncomputable section

namespace GoldbachResearch.SmoothEnergy

open Finset

private lemma short_crossing (n W : ℕ) (Y : ℝ)
    (hW : 0 < W) (hY : 1 ≤ Y) (hWn : W ≤ n)
    (hp : ∀ p ∈ n.primeFactors, (p : ℝ) ≤ Y) :
    ∃ d : ℕ, d ∣ n ∧ W ≤ d ∧ (d : ℝ) ≤ (W : ℝ) * Y := by
  induction n using Nat.strong_induction_on with
  | ind n ih =>
    have hn : 0 < n := hW.trans_le hWn
    by_cases hnW : n ≤ W
    · refine ⟨n, dvd_rfl, hWn, ?_⟩
      calc
        (n : ℝ) ≤ (W : ℝ) := by exact_mod_cast hnW
        _ = (W : ℝ) * 1 := by simp
        _ ≤ (W : ℝ) * Y := mul_le_mul_of_nonneg_left hY (by positivity)
    · obtain ⟨p, hprime, hpn⟩ := Nat.exists_prime_and_dvd (show n ≠ 1 by omega)
      have hpY : (p : ℝ) ≤ Y := hp p (Nat.mem_primeFactors.mpr ⟨hprime, hpn, hn.ne'⟩)
      have hm_lt : n / p < n := Nat.div_lt_self hn hprime.one_lt
      have hmn : n / p ∣ n := Nat.div_dvd_of_dvd hpn
      by_cases hmW : W ≤ n / p
      · obtain ⟨d, hdm, hdW, hdY⟩ := ih (n / p) hm_lt hmW
          (fun q hq => hp q (Nat.primeFactors_mono hmn hn.ne' hq))
        exact ⟨d, hdm.trans hmn, hdW, hdY⟩
      · refine ⟨n, dvd_rfl, hWn, ?_⟩
        have hmW' : ((n / p : ℕ) : ℝ) ≤ (W : ℝ) := by
          exact_mod_cast (le_of_lt (lt_of_not_ge hmW))
        calc
          (n : ℝ) = ((n / p : ℕ) : ℝ) * (p : ℝ) := by
            rw [← Nat.cast_mul, Nat.div_mul_cancel hpn]
          _ ≤ (W : ℝ) * Y := mul_le_mul hmW' hpY (by positivity) (by positivity)

private lemma short_dvd_unique {a b d : ℕ} (hda : d ∣ a) (hdb : d ∣ b)
    (hab : a < b + d) (hba : b < a + d) : a = b := by
  by_cases h : a < b
  · have hpos : 0 < b - a := by omega
    have hle := Nat.le_of_dvd hpos (Nat.dvd_sub hdb hda)
    omega
  · by_cases h' : b < a
    · have hpos : 0 < a - b := by omega
      have hle := Nat.le_of_dvd hpos (Nat.dvd_sub hda hdb)
      omega
    · omega

/-- An interval of width W has at most (W Y)^s times the weighted smooth mass. -/
theorem card_short_le_mass {X W : ℕ} {A : Finset ℕ} {s Y : ℝ}
    (hA : A ⊆ stock X) (hclose : ∀ a ∈ A, ∀ b ∈ A, a < b + W)
    (hW : 0 < W) (hs : 0 ≤ s) (hY : 1 ≤ Y)
    (hp : ∀ n ∈ A, ∀ p ∈ n.primeFactors, (p : ℝ) ≤ Y) :
    (A.card : ℝ) ≤ ((W : ℝ) * Y) ^ s * mass X s := by
  classical
  have hm : ∀ n : ℕ, ∃ d : ℕ, n ∈ A →
      d ∣ n ∧ (d : ℝ) ≤ (W : ℝ) * Y ∧
      (if n < W then d = n else W ≤ d) := by
    intro n
    by_cases hnA : n ∈ A
    · by_cases hnW : n < W
      · refine ⟨n, fun _ => ⟨dvd_rfl, ?_, by simp [hnW]⟩⟩
        have hnW' : (n : ℝ) ≤ (W : ℝ) := by exact_mod_cast hnW.le
        calc
          (n : ℝ) ≤ (W : ℝ) := hnW'
          _ = (W : ℝ) * 1 := by simp
          _ ≤ (W : ℝ) * Y := mul_le_mul_of_nonneg_left hY (by positivity)
      · obtain ⟨d, hdn, hdW, hdY⟩ := short_crossing n W Y hW hY
          (le_of_not_gt hnW) (hp n hnA)
        exact ⟨d, fun _ => ⟨hdn, hdY, by simp [hnW, hdW]⟩⟩
    · exact ⟨n, fun hn => (hnA hn).elim⟩
  choose d hd using hm
  have hinj : Set.InjOn d A := by
    intro a ha b hb heq
    have had := hd a ha
    have hbd := hd b hb
    by_cases haW : a < W <;> by_cases hbW : b < W
    · have haEq : d a = a := by simpa [haW] using had.2.2
      have hbEq : d b = b := by simpa [hbW] using hbd.2.2
      exact haEq.symm.trans (heq.trans hbEq)
    · have haEq : d a = a := by simpa [haW] using had.2.2
      have hbdW : W ≤ d b := by simpa [hbW] using hbd.2.2
      omega
    · have haDW : W ≤ d a := by simpa [haW] using had.2.2
      have hbEq : d b = b := by simpa [hbW] using hbd.2.2
      omega
    · have hadW : W ≤ d a := by simpa [haW] using had.2.2
      exact short_dvd_unique had.1 (heq ▸ hbd.1)
        ((hclose a ha b hb).trans_le (Nat.add_le_add_left hadW b))
        ((hclose b hb a ha).trans_le (Nat.add_le_add_left hadW a))
  have hB : A.image d ⊆ stock X := by
    intro u hu
    obtain ⟨n, hn, rfl⟩ := mem_image.mp hu
    exact stock_of_dvd (hA hn) (hd n hn).1
  have hBY : ∀ u ∈ A.image d, (u : ℝ) ≤ (W : ℝ) * Y := by
    intro u hu
    obtain ⟨n, hn, rfl⟩ := mem_image.mp hu
    exact (hd n hn).2.1
  have hWY : (0 : ℝ) < (W : ℝ) * Y :=
    mul_pos (by exact_mod_cast hW) (by linarith)
  have hcard : ((A.image d).card : ℝ) * ((W : ℝ) * Y) ^ (-s) ≤ mass X s := by
    calc
      _ = ∑ _ ∈ A.image d, ((W : ℝ) * Y) ^ (-s) := by simp
      _ ≤ ∑ u ∈ A.image d, (u : ℝ) ^ (-s) := by
        apply sum_le_sum
        intro u hu
        have hu0 := (mem_stock.mp (hB hu)).1.1
        exact Real.rpow_le_rpow_of_nonpos (by exact_mod_cast hu0) (hBY u hu)
          (neg_nonpos.mpr hs)
      _ ≤ mass X s := sum_le_sum_of_subset_of_nonneg hB (by intros; positivity)
  rw [card_image_of_injOn hinj, Real.rpow_neg hWY.le, ← div_eq_mul_inv,
    div_le_iff₀ (Real.rpow_pos_of_pos hWY _)] at hcard
  simpa [mul_comm] using hcard

/-- Count multiples in a short stock by applying the divisor assignment to their quotients. -/
theorem multiples_short_le_mass {X W g : ℕ} {A : Finset ℕ} {s Y : ℝ}
    (hA : A ⊆ stock X) (hclose : ∀ a ∈ A, ∀ b ∈ A, a < b + W)
    (hg : 0 < g) (hW : 0 < W) (hs : 0 ≤ s) (hY : 1 ≤ Y)
    (hp : ∀ n ∈ stock X, ∀ p ∈ n.primeFactors, (p : ℝ) ≤ Y) :
    ((min g W : ℕ) : ℝ) ^ s * ((A.filter (fun n => g ∣ n)).card : ℝ) ≤
      (2 * (W : ℝ) * Y) ^ s * mass X s := by
  let C := A.filter (fun n => g ∣ n)
  let B := C.image (fun n => n / g)
  let Q := W / g + 1
  have hBQ : ∀ a ∈ B, ∀ b ∈ B, a < b + Q := by
    intro a ha b hb
    obtain ⟨a', ha', rfl⟩ := mem_image.mp ha
    obtain ⟨b', hb', rfl⟩ := mem_image.mp hb
    have hbg : g ∣ b' := (mem_filter.mp hb').2
    have hWg : W < Q * g :=
      (Nat.div_lt_iff_lt_mul hg).mp (Nat.lt_succ_self (W / g))
    apply (Nat.div_lt_iff_lt_mul hg).mpr
    rw [Nat.add_mul, Nat.div_mul_cancel hbg]
    exact (hclose a' (mem_filter.mp ha').1 b' (mem_filter.mp hb').1).trans
      (Nat.add_lt_add_left hWg b')
  have hB : B ⊆ stock X := by
    intro b hb
    obtain ⟨n, hn, rfl⟩ := mem_image.mp hb
    obtain ⟨hnA, hgn⟩ := mem_filter.mp hn
    exact stock_of_dvd (hA hnA) (Nat.div_dvd_of_dvd hgn)
  have hinj : Set.InjOn (fun n : ℕ => n / g) C := by
    intro a ha b hb hab
    simpa only [Nat.mul_div_cancel' (mem_filter.mp ha).2,
      Nat.mul_div_cancel' (mem_filter.mp hb).2] using congrArg (fun m => g * m) hab
  have hcard : B.card = C.card := card_image_of_injOn hinj
  have hbase : min g W * Q ≤ 2 * W := by
    dsimp [Q]
    rw [Nat.mul_add, Nat.mul_one, two_mul]
    exact Nat.add_le_add
      ((Nat.mul_le_mul_right (W / g) (min_le_left g W)).trans (Nat.mul_div_le W g))
      (min_le_right g W)
  have hBcard := card_short_le_mass hB hBQ (show 0 < Q from Nat.zero_lt_succ _)
    hs hY (fun n hn => hp n (hB hn))
  rw [hcard] at hBcard
  change ((min g W : ℕ) : ℝ) ^ s * (C.card : ℝ) ≤
    (2 * (W : ℝ) * Y) ^ s * mass X s
  calc
    _ ≤ ((min g W : ℕ) : ℝ) ^ s * (((Q : ℝ) * Y) ^ s * mass X s) :=
      mul_le_mul_of_nonneg_left hBcard (Real.rpow_nonneg (by positivity) _)
    _ = (((min g W : ℕ) : ℝ) * ((Q : ℝ) * Y)) ^ s * mass X s := by
      rw [← mul_assoc, ← Real.mul_rpow (by positivity) (by positivity)]
    _ ≤ (2 * (W : ℝ) * Y) ^ s * mass X s := by
      apply mul_le_mul_of_nonneg_right _ (mass_nonneg X s)
      apply Real.rpow_le_rpow (by positivity) _ hs
      rw [← mul_assoc]
      apply mul_le_mul_of_nonneg_right _ (by linarith)
      exact_mod_cast hbase

end GoldbachResearch.SmoothEnergy
