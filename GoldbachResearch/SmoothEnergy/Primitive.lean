module

public import GoldbachResearch.SmoothEnergy.Definitions
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring

public section

/-!
An exact positive-gap comparison for S01. Factor out the gcd of each
pair *before* bounding its contribution, keeping the original cutoff.
-/

noncomputable section

namespace GoldbachResearch.SmoothEnergy

open Finset

@[simp] theorem mem_stock {X n : ℕ} :
    n ∈ stock X ↔ (0 < n ∧ n ≤ X) ∧ Smooth X n := by
  classical
  simp [stock]

theorem dyadic_subset_stock (X : ℕ) : dyadic X ⊆ stock X := by
  classical
  intro n hn
  simp only [dyadic, mem_filter, mem_Ioc] at hn
  exact mem_stock.mpr ⟨⟨lt_of_le_of_lt (Nat.zero_le _) hn.1.1, hn.1.2⟩, hn.2.2⟩

theorem stock_of_dvd {X a g : ℕ} (ha : a ∈ stock X) (hg : g ∣ a) :
    g ∈ stock X := by
  obtain ⟨⟨ha0, haX⟩, has⟩ := mem_stock.mp ha
  exact mem_stock.mpr ⟨⟨Nat.pos_of_dvd_of_pos hg ha0, (Nat.le_of_dvd ha0 hg).trans haX⟩,
    fun q hq => has q (Nat.primeFactors_mono hg ha0.ne' hq)⟩

theorem mass_nonneg (X : ℕ) (s : ℝ) : 0 ≤ mass X s := by
  exact sum_nonneg fun _ _ => Real.rpow_nonneg (by positivity) _

theorem primitiveGap_nonneg (X : ℕ) (s : ℝ) (k : ℕ) : 0 ≤ primitiveGap X s k := by
  unfold primitiveGap
  apply sum_nonneg
  intro ab _
  positivity

theorem primitiveEnergy_nonneg (X : ℕ) (s : ℝ) : 0 ≤ primitiveEnergy X s :=
  sum_nonneg fun _ _ => sq_nonneg _

theorem card_mul_weight_le_mass {X : ℕ} {A : Finset ℕ} (hA : A ⊆ stock X)
    {s : ℝ} (hs : 0 ≤ s) :
    (A.card : ℝ) * (X : ℝ) ^ (-s) ≤ mass X s := by
  calc
    _ = ∑ _ ∈ A, (X : ℝ) ^ (-s) := by simp
    _ ≤ ∑ n ∈ A, (n : ℝ) ^ (-s) := by
      apply sum_le_sum
      intro n hn
      obtain ⟨hn0, hnX⟩ := (mem_stock.mp (hA hn)).1
      exact Real.rpow_le_rpow_of_nonpos (by exact_mod_cast hn0) (by exact_mod_cast hnX)
        (neg_nonpos.mpr hs)
    _ ≤ mass X s := sum_le_sum_of_subset_of_nonneg hA (by intros; positivity)

private def core (g : ℕ) (ab : ℕ × ℕ) := (ab.1 / g, ab.2 / g)

private def fiber (A : Finset ℕ) (k g : ℕ) :=
  (gapPairs A k).filter (fun ab => Nat.gcd ab.1 ab.2 = g)

private lemma fiber_data {X k g : ℕ} {A : Finset ℕ} (hA : A ⊆ stock X)
    {ab : ℕ × ℕ} (hab : ab ∈ fiber A k g) :
    (ab.1 ∈ stock X ∧ ab.2 ∈ stock X) ∧ g ∣ ab.1 ∧ g ∣ ab.2 ∧ g ∣ k := by
  obtain ⟨hp, hg⟩ := mem_filter.mp hab
  obtain ⟨hmem, hk⟩ := mem_filter.mp hp
  obtain ⟨ha, hb⟩ := mem_product.mp hmem
  have hga : g ∣ ab.1 := hg ▸ Nat.gcd_dvd_left _ _
  have hgb : g ∣ ab.2 := hg ▸ Nat.gcd_dvd_right _ _
  exact ⟨⟨hA ha, hA hb⟩, hga, hgb, (Nat.dvd_add_iff_right hgb).mpr (hk ▸ hga)⟩

private lemma fiber_inj {X k g : ℕ} {A : Finset ℕ} (hA : A ⊆ stock X) :
    Set.InjOn (core g) (fiber A k g) := by
  intro ab hab cd hcd heq
  obtain ⟨_, hga, hgb, _⟩ := fiber_data hA hab
  obtain ⟨_, hgc, hgd, _⟩ := fiber_data hA hcd
  have h₁ : ab.1 / g = cd.1 / g := congrArg Prod.fst heq
  have h₂ : ab.2 / g = cd.2 / g := congrArg Prod.snd heq
  apply Prod.ext
  · simpa only [Nat.mul_div_cancel' hga, Nat.mul_div_cancel' hgc] using
      congrArg (fun n => g * n) h₁
  · simpa only [Nat.mul_div_cancel' hgb, Nat.mul_div_cancel' hgd] using
      congrArg (fun n => g * n) h₂

private lemma core_subset {X k g : ℕ} {A : Finset ℕ} (hA : A ⊆ stock X)
    (hg : g ∈ stock X) :
    (fiber A k g).image (core g) ⊆
      (gapPairs (stock X) (k / g)).filter (fun ab => Nat.Coprime ab.1 ab.2) := by
  have hg0 := (mem_stock.mp hg).1.1
  intro uv huv
  obtain ⟨ab, hab, rfl⟩ := mem_image.mp huv
  obtain ⟨⟨ha, hb⟩, hga, hgb, hgk⟩ := fiber_data hA hab
  obtain ⟨hp, heq⟩ := mem_filter.mp hab
  have habk := (mem_filter.mp hp).2
  refine mem_filter.mpr ⟨mem_filter.mpr ⟨mem_product.mpr ⟨stock_of_dvd ha
    (Nat.div_dvd_of_dvd hga), stock_of_dvd hb (Nat.div_dvd_of_dvd hgb)⟩, ?_⟩, ?_⟩
  · change ab.1 / g = ab.2 / g + k / g
    apply Nat.eq_of_mul_eq_mul_left hg0
    rw [Nat.mul_add, Nat.mul_div_cancel' hga, Nat.mul_div_cancel' hgb,
      Nat.mul_div_cancel' hgk, habk]
  · change Nat.Coprime (ab.1 / g) (ab.2 / g)
    rw [← heq]
    exact Nat.coprime_div_gcd_div_gcd (heq.symm ▸ hg0)

private def pairWeight (s : ℝ) (ab : ℕ × ℕ) :=
  (ab.1 : ℝ) ^ (-(s / 2)) * (ab.2 : ℝ) ^ (-(s / 2))

private lemma fiber_weight {X k g : ℕ} {A : Finset ℕ} (hA : A ⊆ stock X)
    (hg : g ∈ stock X) {s : ℝ} (hs : 0 ≤ s)
    {ab : ℕ × ℕ} (hab : ab ∈ fiber A k g) :
    (X : ℝ) ^ (-s) ≤ (g : ℝ) ^ (-s) * pairWeight s (core g ab) := by
  obtain ⟨⟨ha, hb⟩, hga, hgb, _⟩ := fiber_data hA hab
  obtain ⟨ha0, haX⟩ := (mem_stock.mp ha).1
  obtain ⟨hb0, hbX⟩ := (mem_stock.mp hb).1
  have hg0 : (0 : ℝ) < g := by exact_mod_cast (mem_stock.mp hg).1.1
  have hx : (0 : ℝ) < X := by exact_mod_cast ha0.trans_le haX
  have ww (y : ℝ) (hy : 0 < y) : y ^ (-s) = y ^ (-(s/2)) * y ^ (-(s/2)) := by
    rw [← Real.rpow_add hy]; ring_nf
  have comp (y : ℕ) (hy : 0 < y) (hyX : y ≤ X) (hgy : g ∣ y) :
      (X : ℝ) ^ (-(s/2)) ≤ (g : ℝ) ^ (-(s/2)) * ((y / g : ℕ) : ℝ) ^ (-(s/2)) := by
    rw [← Real.mul_rpow hg0.le (by positivity), ← Nat.cast_mul, Nat.mul_div_cancel' hgy]
    exact Real.rpow_le_rpow_of_nonpos (by exact_mod_cast hy) (by exact_mod_cast hyX)
      (by linarith)
  rw [ww _ hx, ww _ hg0]
  refine (mul_le_mul (comp _ ha0 haX hga) (comp _ hb0 hbX hgb)
    (by positivity) (by positivity)).trans ?_
  unfold pairWeight core
  dsimp
  exact le_of_eq (by ring)

private theorem fiber_card_le {X k g : ℕ} {A : Finset ℕ} (hA : A ⊆ stock X)
    (hg : g ∈ stock X) {s : ℝ} (hs : 0 ≤ s) :
    ((fiber A k g).card : ℝ) * (X : ℝ) ^ (-s) ≤
      (g : ℝ) ^ (-s) * (if g ∣ k then primitiveGap X s (k/g) else 0) := by
  by_cases hgk : g ∣ k
  · rw [ite_eq_left hgk]
    calc
      _ = ∑ _ ∈ fiber A k g, (X : ℝ) ^ (-s) := by simp
      _ ≤ ∑ ab ∈ fiber A k g, (g : ℝ) ^ (-s) * pairWeight s (core g ab) :=
        sum_le_sum fun _ hab => fiber_weight hA hg hs hab
      _ = (g : ℝ) ^ (-s) * ∑ uv ∈ (fiber A k g).image (core g), pairWeight s uv := by
        rw [sum_image (fiber_inj hA), mul_sum]
      _ ≤ _ := by
        apply mul_le_mul_of_nonneg_left _ (by positivity)
        exact sum_le_sum_of_subset_of_nonneg (core_subset hA hg)
          (by intros; unfold pairWeight; positivity)
  · have hempty : fiber A k g = ∅ := by
      apply eq_empty_iff_forall_notMem.mpr
      intro ab hab
      exact hgk (fiber_data hA hab).2.2.2
    simp [hempty, hgk]

/-- The full multiplicity is bounded by a sum of dilates of the primitive
gap weights, with no factor for the number of divisors of the gap. -/
theorem gapRep_weighted_le {X : ℕ} {A : Finset ℕ} (hA : A ⊆ stock X)
    {s : ℝ} (hs : 0 ≤ s) (k : ℕ) :
    (gapRep A k : ℝ) * (X : ℝ) ^ (-s) ≤
    ∑ g ∈ stock X, (g : ℝ) ^ (-s) *
      (if g ∣ k then primitiveGap X s (k/g) else 0) := by
  have hm : Set.MapsTo (fun ab : ℕ × ℕ => Nat.gcd ab.1 ab.2)
      (gapPairs A k) (stock X) := by
    intro ab hab
    exact stock_of_dvd (hA (mem_product.mp (mem_filter.mp hab).1).1)
      (Nat.gcd_dvd_left _ _)
  have hc : gapRep A k = ∑ g ∈ stock X, (fiber A k g).card :=
    card_eq_sum_card_fiberwise hm
  rw [hc, Nat.cast_sum, sum_mul]
  exact sum_le_sum fun _ hg => fiber_card_le hA hg hs

end GoldbachResearch.SmoothEnergy
