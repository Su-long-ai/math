module

public import GoldbachResearch.SmoothEnergy.Difference
public import GoldbachResearch.SmoothEnergy.Primitive
public import GoldbachResearch.SmoothEnergy.Divisor
public import Mathlib.Data.Finset.Powerset
public import Mathlib.Data.Nat.Factorization.Basic
public import Mathlib.Algebra.Order.Floor.Semiring
public import GoldbachResearch.SmoothEnergy.Reduction

@[expose] public section

/-!
Finite prime-colour sums for the strict cross-coprime S01 receiver.
Colourings are literal subsets of a fixed finite set. The finite reduction
uses only these sums, true gcd division, and the divisor count of a nonzero
gap. Its asymptotic interface still assumes the strict cross-coprime bound.
-/

noncomputable section

namespace GoldbachResearch.SmoothEnergy

open Finset

section FiniteColour

variable {ι : Type*} [DecidableEq ι]

/-- The colour choices extending forced red sites `R` and blue sites `B`. -/
def admissibleColours (U R B : Finset ι) : Finset (Finset ι) :=
  U.powerset.filter fun c => R ⊆ c ∧ Disjoint c B

/-- Count the choices by the free sites, or get zero when the colours conflict. -/
theorem card_admissibleColours (U R B : Finset ι) (hR : R ⊆ U) :
    (admissibleColours U R B).card =
      if Disjoint R B then 2 ^ (U \ (R ∪ B)).card else 0 := by
  classical
  by_cases hd : Disjoint R B
  · rw [ite_eq_left hd, ← card_powerset]
    refine card_nbij' (fun c => c \ R) (fun c => R ∪ c) ?_ ?_ ?_ ?_
    · intro c hc
      obtain ⟨hcU, hRc, hcB⟩ : c ⊆ U ∧ R ⊆ c ∧ Disjoint c B := by
        simpa only [Finset.mem_coe, admissibleColours, mem_filter, mem_powerset] using hc
      apply mem_powerset.mpr
      intro p hp
      obtain ⟨hpc, hpR⟩ := mem_sdiff.mp hp
      exact mem_sdiff.mpr ⟨hcU hpc, fun h => (mem_union.mp h).elim hpR
        (fun hpB => disjoint_left.mp hcB hpc hpB)⟩
    · intro c hc
      have hcF : c ⊆ U \ (R ∪ B) := mem_powerset.mp hc
      simp only [Finset.mem_coe, admissibleColours, mem_filter, mem_powerset]
      refine ⟨?_, subset_union_left, disjoint_left.mpr ?_⟩
      · intro p hp
        exact (mem_union.mp hp).elim (fun h => hR h) (fun h => (mem_sdiff.mp (hcF h)).1)
      · intro p hp hpB
        exact (mem_union.mp hp).elim (fun hpR => disjoint_left.mp hd hpR hpB)
          (fun hpc => (mem_sdiff.mp (hcF hpc)).2 (mem_union_right _ hpB))
    · intro c hc
      have hRc : R ⊆ c := (mem_filter.mp hc).2.1
      ext p
      by_cases hp : p ∈ R
      · simp [hp, hRc hp]
      · simp [hp]
    · intro c hc
      have hcF : c ⊆ U \ (R ∪ B) := mem_powerset.mp hc
      ext p
      by_cases hp : p ∈ R
      · have hpc : p ∉ c := fun h => (mem_sdiff.mp (hcF h)).2 (mem_union_left _ hp)
        simp [hp, hpc]
      · simp [hp]
  · rw [ite_eq_right hd]
    apply card_eq_zero.mpr
    apply eq_empty_iff_forall_notMem.mpr
    intro c hc
    obtain ⟨_, hRc, hcB⟩ := mem_filter.mp hc
    exact hd (disjoint_left.mpr (fun _ hpR hpB => disjoint_left.mp hcB (hRc hpR) hpB))

/-- The inverse survival probability, expressed without division. -/
def colourWeight (c R B : Finset ι) : ℕ :=
  if R ⊆ c ∧ Disjoint c B then 2 ^ (R.card + B.card) else 0

theorem sum_colourWeight {U R B : Finset ι}
    (hR : R ⊆ U) (hB : B ⊆ U) (hd : Disjoint R B) :
    (∑ c ∈ U.powerset, colourWeight c R B) = 2 ^ U.card := by
  rw [show (∑ c ∈ U.powerset, colourWeight c R B) =
      (admissibleColours U R B).card * 2 ^ (R.card + B.card) by
        classical
        simp only [colourWeight]; rw [← sum_filter]; simp [admissibleColours]]
  rw [card_admissibleColours U R B hR, ite_eq_left hd, ← pow_add]
  congr 1
  have hu : R ∪ B ⊆ U := union_subset hR hB
  rw [card_sdiff_of_subset hu, card_union_of_disjoint hd]
  have hn : R.card + B.card ≤ U.card := by
    simpa only [card_union_of_disjoint hd] using card_le_card hu
  omega

private theorem colourWeight_mul_eq (c R B R' B' : Finset ι) :
    colourWeight c R B * colourWeight c R' B' =
      if R ∪ R' ⊆ c ∧ Disjoint c (B ∪ B')
      then 2 ^ (R.card + B.card + (R'.card + B'.card)) else 0 := by
  classical
  simp only [colourWeight, union_subset_iff, disjoint_union_right]
  have hcond : ((R ⊆ c ∧ R' ⊆ c) ∧ Disjoint c B ∧ Disjoint c B') ↔
      (R ⊆ c ∧ Disjoint c B) ∧ (R' ⊆ c ∧ Disjoint c B') := by tauto
  simp only [hcond]
  split_ifs <;> simp [pow_add, mul_assoc] <;> tauto

/-- Exact joint moment. The factor `2 ^ U.card` clears the uniform
probability denominator. Reused primes on the same shore are counted once. -/
theorem sum_colourWeight_mul {U R B R' B' : Finset ι}
    (hR : R ⊆ U) (hB : B ⊆ U) (hR' : R' ⊆ U) (hB' : B' ⊆ U) :
    (∑ c ∈ U.powerset, colourWeight c R B * colourWeight c R' B') =
      if Disjoint (R ∪ R') (B ∪ B') then
        2 ^ U.card * 2 ^ ((R ∩ R').card + (B ∩ B').card)
      else 0 := by
  classical
  simp_rw [colourWeight_mul_eq]
  rw [← sum_filter]
  change (∑ _ ∈ admissibleColours U (R ∪ R') (B ∪ B'),
    2 ^ (R.card + B.card + (R'.card + B'.card))) = _
  rw [sum_const, nsmul_eq_mul, card_admissibleColours _ _ _
    (union_subset hR hR')]
  split_ifs with h
  · change (2 : ℕ) ^ (U \ ((R ∪ R') ∪ (B ∪ B'))).card *
      2 ^ (R.card + B.card + (R'.card + B'.card)) = _
    rw [← pow_add, ← pow_add]
    congr 1
    have hu : (R ∪ R') ∪ (B ∪ B') ⊆ U :=
      union_subset (union_subset hR hR') (union_subset hB hB')
    have hcard := card_le_card hu
    rw [card_sdiff_of_subset hu, card_union_of_disjoint h] at *
    have hr := card_union_add_card_inter R R'
    have hb := card_union_add_card_inter B B'
    omega
  · simp

end FiniteColour

section Row

variable {ι σ : Type*} [DecidableEq ι]

/-- Finite Jensen for compensated colours. The weights may be arbitrary
real weights on the actual witnesses (including the primitive
gap weights of the original reduction). -/
theorem sq_sum_le_compatible
    (U : Finset ι) (A : Finset σ) (R B : σ → Finset ι) (w : σ → ℝ)
    (hR : ∀ a ∈ A, R a ⊆ U) (hB : ∀ a ∈ A, B a ⊆ U)
    (hd : ∀ a ∈ A, Disjoint (R a) (B a)) :
    (∑ a ∈ A, w a) ^ 2 ≤
      ∑ a ∈ A, ∑ b ∈ A,
        if Disjoint (R a ∪ R b) (B a ∪ B b) then
          (2 : ℝ) ^ ((R a ∩ R b).card + (B a ∩ B b).card) * (w a * w b)
        else 0 := by
  classical
  let n : ℝ := (2 : ℝ) ^ U.card
  let z (a : σ) (c : Finset ι) : ℝ :=
    (colourWeight c (R a) (B a) : ℝ) * w a
  let f (c : Finset ι) : ℝ := ∑ a ∈ A, z a c
  let t (a b : σ) : ℝ :=
    if Disjoint (R a ∪ R b) (B a ∪ B b) then
      (2 : ℝ) ^ ((R a ∩ R b).card + (B a ∩ B b).card) * (w a * w b)
    else 0
  have hsingle (a : σ) (ha : a ∈ A) :
      ∑ c ∈ U.powerset, z a c = n * w a := by
    unfold z
    rw [← sum_mul]
    have hs := sum_colourWeight (hR a ha) (hB a ha) (hd a ha)
    exact congrArg (fun k : ℝ => k * w a)
      (show (∑ c ∈ U.powerset, (colourWeight c (R a) (B a) : ℝ)) = n by
        dsimp [n]; exact_mod_cast hs)
  have hpair (a b : σ) (ha : a ∈ A) (hb : b ∈ A) :
      ∑ c ∈ U.powerset, z a c * z b c = n * t a b := by
    have hs := sum_colourWeight_mul (hR a ha) (hB a ha) (hR b hb) (hB b hb)
    have hc : (∑ c ∈ U.powerset, (colourWeight c (R a) (B a) : ℝ) *
        (colourWeight c (R b) (B b) : ℝ)) =
      if Disjoint (R a ∪ R b) (B a ∪ B b) then
        n * (2 : ℝ) ^ ((R a ∩ R b).card + (B a ∩ B b).card) else 0 := by
      by_cases h : Disjoint (R a ∪ R b) (B a ∪ B b)
      · simp only [ite_eq_left h] at hs ⊢
        dsimp [n]; exact_mod_cast hs
      · simp only [ite_eq_right h] at hs ⊢
        exact_mod_cast hs
    calc
      _ = (∑ c ∈ U.powerset, (colourWeight c (R a) (B a) : ℝ) *
          (colourWeight c (R b) (B b) : ℝ)) * (w a * w b) := by
            rw [sum_mul]
            apply sum_congr rfl
            intro c _
            simp only [z]
            ring
      _ = _ := by
        rw [hc]
        by_cases h : Disjoint (R a ∪ R b) (B a ∪ B b)
        · simp only [t, ite_eq_left h, mul_assoc]
        · simp only [t, ite_eq_right h, zero_mul, mul_zero]
  have hf : ∑ c ∈ U.powerset, f c = n * ∑ a ∈ A, w a := by
    unfold f
    rw [sum_comm, mul_sum]
    exact sum_congr rfl hsingle
  have hff : ∑ c ∈ U.powerset, f c ^ 2 = n * ∑ a ∈ A, ∑ b ∈ A, t a b := by
    simp only [f, pow_two, sum_mul_sum]
    rw [sum_comm, mul_sum]
    apply sum_congr rfl
    intro a ha
    rw [sum_comm, mul_sum]
    exact sum_congr rfl fun b hb => hpair a b ha hb
  have hj := sum_sq_le_sum_mul_sum_of_sq_le_mul U.powerset (r := f)
    (f := fun _ => (1 : ℝ)) (g := fun c => f c ^ 2)
    (by intros; norm_num) (by intros; positivity) (by intros; simp)
  simp only [hf, hff, sum_const, card_powerset, nsmul_eq_mul, mul_one] at hj
  have hn : 0 < n ^ 2 := by unfold n; positivity
  apply le_of_mul_le_mul_left _ hn
  change n ^ 2 * (∑ a ∈ A, w a) ^ 2 ≤ n ^ 2 * (∑ a ∈ A, ∑ b ∈ A, t a b)
  have he : ((n * ∑ a ∈ A, w a) ^ 2) = n ^ 2 * (∑ a ∈ A, w a) ^ 2 := by ring
  rw [he] at hj
  simpa only [← mul_assoc, ← pow_two, n, Nat.cast_pow, Nat.cast_ofNat] using hj

end Row

section PrimeRow

/-- A non-colour fact: both real same-shore gcds divide the common
gap after transposition; they are coprime by primitivity of one gap pair. -/
theorem sameShore_gcd_mul_dvd {x y x' y' h : ℕ}
    (hxy : x = y + h) (hx'y' : x' = y' + h) (hc : x.Coprime y) :
    x.gcd x' * y.gcd y' ∣ ((x : ℤ) - (x' : ℤ)).natAbs := by
  have hk : (x : ℤ) - x' = (y : ℤ) - y' := by omega
  have hx : x.gcd x' ∣ x := Nat.gcd_dvd_left _ _
  have hy : y.gcd y' ∣ y := Nat.gcd_dvd_left _ _
  have hx' : x.gcd x' ∣ x' := Nat.gcd_dvd_right _ _
  have hy' : y.gcd y' ∣ y' := Nat.gcd_dvd_right _ _
  have hr : x.gcd x' ∣ ((x : ℤ) - (x' : ℤ)).natAbs :=
    Int.natCast_dvd.mp (dvd_sub (Int.natCast_dvd_ofNat.mpr hx) (Int.natCast_dvd_ofNat.mpr hx'))
  have hs : y.gcd y' ∣ ((x : ℤ) - (x' : ℤ)).natAbs := by
    rw [hk]
    exact Int.natCast_dvd.mp
      (dvd_sub (Int.natCast_dvd_ofNat.mpr hy) (Int.natCast_dvd_ofNat.mpr hy'))
  exact ((hc.coprime_dvd_left hx).coprime_dvd_right hy).mul_dvd_of_dvd_of_dvd hr hs

/-- In the strict part of a genuine primitive row, the joint compensation
weight is bounded by the number of divisors of the actual nonzero transposed gap. -/
theorem sameShore_colourWeight_le_divisors {x y x' y' h : ℕ}
    (hnx : x ≠ 0) (hny : y ≠ 0) (hnx' : x' ≠ 0) (hny' : y' ≠ 0)
    (hxy : x = y + h) (hx'y' : x' = y' + h) (hc : x.Coprime y) (hne : x ≠ x') :
    2 ^ ((x.primeFactors ∩ x'.primeFactors).card +
      (y.primeFactors ∩ y'.primeFactors).card) ≤
      (((x : ℤ) - (x' : ℤ)).natAbs).divisors.card := by
  let k : ℕ := ((x : ℤ) - (x' : ℤ)).natAbs
  let r := x.gcd x'
  let s := y.gcd y'
  have hk : k ≠ 0 := by
    intro hz
    have hz' : (x : ℤ) - (x' : ℤ) = 0 := Int.natAbs_eq_zero.mp hz
    exact hne (by exact_mod_cast sub_eq_zero.mp hz')
  have hrc : r.Coprime s :=
    (hc.coprime_dvd_left (Nat.gcd_dvd_left _ _)).coprime_dvd_right (Nat.gcd_dvd_left _ _)
  have hprod : r * s ∣ k := sameShore_gcd_mul_dvd hxy hx'y' hc
  have hup : (r * s).primeFactors ⊆ k.primeFactors := Nat.primeFactors_mono hprod hk
  rw [← Nat.primeFactors_gcd hnx hnx', ← Nat.primeFactors_gcd hny hny']
  have hcard : (r * s).primeFactors.card = r.primeFactors.card + s.primeFactors.card := by
    rw [hrc.primeFactors_mul, card_union_of_disjoint hrc.disjoint_primeFactors]
  change 2 ^ (r.primeFactors.card + s.primeFactors.card) ≤ k.divisors.card
  rw [← hcard]
  calc
    _ ≤ 2 ^ k.primeFactors.card := Nat.pow_le_pow_right (by decide) (card_le_card hup)
    _ ≤ _ := by
      rw [Nat.card_divisors hk, ← prod_const]
      exact prod_le_prod fun p hp => by
        have hpF : p ∈ k.factorization.support := by simpa using hp
        have hp0 := Finsupp.mem_support_iff.mp hpF
        omega

end PrimeRow

section Receiver

/-- The genuinely primitive `h`-gap witnesses at the indicated stock. -/
def coprimeGapWitnesses (A : Finset ℕ) (h : ℕ) : Finset (ℕ × ℕ) :=
  (gapPairs A h).filter fun a => a.1.Coprime a.2

/-- Strict and cross-coprime comparisons, in the original `h`-row
coordinates. In the transposed coordinates the common nonzero difference
is the difference of the two first endpoints. -/
def crossCoprimeGapComparisons (A : Finset ℕ) (h : ℕ) :
    Finset ((ℕ × ℕ) × (ℕ × ℕ)) :=
  (coprimeGapWitnesses A h).offDiag.filter fun ab =>
    (ab.1.1 * ab.2.1).Coprime (ab.1.2 * ab.2.2)

/-- The unweighted strict cross-coprime receiver, with positive original
`h` and both orders of each strict comparison. -/
def crossCoprimeGapEnergy (H : ℕ) (A : Finset ℕ) : ℕ :=
  ∑ h ∈ Ioc 0 H, (crossCoprimeGapComparisons A h).card

private theorem mem_coprimeGapWitnesses {A : Finset ℕ} {h : ℕ} {a : ℕ × ℕ} :
    a ∈ coprimeGapWitnesses A h ↔
      (a.1 ∈ A ∧ a.2 ∈ A) ∧ a.1 = a.2 + h ∧ a.1.Coprime a.2 := by
  simp only [coprimeGapWitnesses, gapPairs, mem_filter, product_eq_sprod, mem_product]
  tauto

/-- A strict cross-coprime comparison really supplies a nonzero
common signed difference after transposing the two literal witnesses. -/
theorem crossCoprimeGapComparison_gap {A : Finset ℕ} {h : ℕ} {a b : ℕ × ℕ}
    (hab : (a,b) ∈ crossCoprimeGapComparisons A h) :
    (a.1 : ℤ) - b.1 = (a.2 : ℤ) - b.2 ∧ (a.1 : ℤ) - b.1 ≠ 0 ∧
      (a.1 * b.1).Coprime (a.2 * b.2) := by
  obtain ⟨hm, hc⟩ := mem_filter.mp hab
  obtain ⟨ha, hb, hne⟩ := mem_offDiag.mp hm
  obtain ⟨_, h₁, _⟩ := mem_coprimeGapWitnesses.mp ha
  obtain ⟨_, h₂, _⟩ := mem_coprimeGapWitnesses.mp hb
  change a.1 = a.2 + h at h₁
  change b.1 = b.2 + h at h₂
  refine ⟨by omega, ?_, hc⟩
  intro hz
  change a ≠ b at hne
  apply hne
  exact Prod.ext (by omega) (by omega)

/-- Primitive energy in one literal row is bounded by the exact coincident
weight and the true strict cross-coprime comparisons with their literal
divisor weights. No divisor estimate is used on the coincident term. -/
theorem coprimeGapWitnesses_sq_le_crossCoprime
    (A : Finset ℕ) (h : ℕ) (hpos : ∀ a ∈ A, 0 < a) :
    (coprimeGapWitnesses A h).card ^ 2 ≤
      (∑ a ∈ coprimeGapWitnesses A h, 2 ^ (a.1.primeFactors.card + a.2.primeFactors.card)) +
      ∑ ab ∈ crossCoprimeGapComparisons A h,
        (((ab.1.1 : ℤ) - (ab.2.1 : ℤ)).natAbs).divisors.card := by
  classical
  let W := coprimeGapWitnesses A h
  let R (a : ℕ × ℕ) := a.1.primeFactors
  let B (a : ℕ × ℕ) := a.2.primeFactors
  let U := W.biUnion fun a => R a ∪ B a
  have hR : ∀ a ∈ W, R a ⊆ U := by
    intro a ha p hp
    exact mem_biUnion.mpr ⟨a, ha, mem_union_left _ hp⟩
  have hB : ∀ a ∈ W, B a ⊆ U := by
    intro a ha p hp
    exact mem_biUnion.mpr ⟨a, ha, mem_union_right _ hp⟩
  have hrec (a : ℕ × ℕ) (ha : a ∈ W) :=
    mem_coprimeGapWitnesses.mp ha
  let t (ab : (ℕ × ℕ) × (ℕ × ℕ)) : ℕ :=
    if Disjoint (R ab.1 ∪ R ab.2) (B ab.1 ∪ B ab.2) then
      2 ^ ((R ab.1 ∩ R ab.2).card + (B ab.1 ∩ B ab.2).card)
    else 0
  have hc : W.card ^ 2 ≤ ∑ ab ∈ W.product W, t ab := by
    have hj := sq_sum_le_compatible U W R B (fun _ => (1 : ℝ)) hR hB
      (fun a ha => (hrec a ha).2.2.disjoint_primeFactors)
    simp only [mul_one, sum_const, nsmul_eq_mul] at hj
    have hcast : (∑ ab ∈ W.product W, (t ab : ℝ)) =
        ∑ a ∈ W, ∑ b ∈ W, if Disjoint (R a ∪ R b) (B a ∪ B b)
          then (2 : ℝ) ^ ((R a ∩ R b).card + (B a ∩ B b).card) else 0 := by
      rw [product_eq_sprod, sum_product]
      apply sum_congr rfl
      intro a _
      apply sum_congr rfl
      intro b _
      unfold t
      split_ifs <;> push_cast <;> rfl
    rw [← hcast] at hj
    exact_mod_cast hj
  have hd : (∑ ab ∈ W.diag, t ab) =
      ∑ a ∈ W, 2 ^ ((R a).card + (B a).card) := by
    rw [diag, sum_map]
    apply sum_congr rfl
    intro a ha
    have hₐ : Disjoint (R a) (B a) := (hrec a ha).2.2.disjoint_primeFactors
    simp [t, hₐ]
  have hoff : (∑ ab ∈ W.offDiag, t ab) ≤
      ∑ ab ∈ crossCoprimeGapComparisons A h,
        (((ab.1.1 : ℤ) - (ab.2.1 : ℤ)).natAbs).divisors.card := by
    change (∑ ab ∈ W.offDiag, t ab) ≤
      ∑ ab ∈ W.offDiag.filter (fun ab => (ab.1.1 * ab.2.1).Coprime (ab.1.2 * ab.2.2)),
        (((ab.1.1 : ℤ) - (ab.2.1 : ℤ)).natAbs).divisors.card
    rw [sum_filter]
    apply sum_le_sum
    intro ab hab
    obtain ⟨ha, hb, hne⟩ := mem_offDiag.mp hab
    have a1 := (hpos _ (hrec _ ha).1.1).ne'
    have a2 := (hpos _ (hrec _ ha).1.2).ne'
    have b1 := (hpos _ (hrec _ hb).1.1).ne'
    have b2 := (hpos _ (hrec _ hb).1.2).ne'
    have h₁ := (hrec _ ha).2.1
    have h₂ := (hrec _ hb).2.1
    have hn : ab.1.1 ≠ ab.2.1 := by
      intro hh
      exact hne (Prod.ext hh (by omega))
    unfold t R B
    have hcompat : Disjoint (ab.1.1.primeFactors ∪ ab.2.1.primeFactors)
        (ab.1.2.primeFactors ∪ ab.2.2.primeFactors) ↔
        (ab.1.1 * ab.2.1).Coprime (ab.1.2 * ab.2.2) := by
      rw [← Nat.primeFactors_mul a1 b1, ← Nat.primeFactors_mul a2 b2,
        Nat.disjoint_primeFactors (Nat.mul_ne_zero a1 b1) (Nat.mul_ne_zero a2 b2)]
    by_cases he : (ab.1.1 * ab.2.1).Coprime (ab.1.2 * ab.2.2)
    · simp only [ite_eq_left he, ite_eq_left (hcompat.mpr he)]
      exact sameShore_colourWeight_le_divisors a1 a2 b1 b2 h₁ h₂ (hrec _ ha).2.2 hn
    · simp only [ite_eq_right he, ite_eq_right (fun h => he (hcompat.mp h)), le_refl]
  rw [product_eq_sprod, ← diag_union_offDiag, sum_union (disjoint_diag_offDiag W), hd] at hc
  exact hc.trans (Nat.add_le_add_left hoff _)

end Receiver

section FrozenReduction

/-- The original cutoff, with a separate genuine (possibly shorter) height. -/
def frozenShortStock (X H : ℕ) : Finset ℕ :=
  (stock X).filter (· ≤ H)

theorem mem_frozenShortStock {X H n : ℕ} :
    n ∈ frozenShortStock X H ↔ n ∈ stock X ∧ n ≤ H := by
  simp only [frozenShortStock, mem_filter]

private def gapGcdBin (A : Finset ℕ) (h g : ℕ) : Finset (ℕ × ℕ) :=
  (gapPairs A h).filter fun a => a.1.gcd a.2 = g

private theorem gapGcdBin_data {A : Finset ℕ} {h g : ℕ} {a : ℕ × ℕ}
    (ha : a ∈ gapGcdBin A h g) :
    (a.1 ∈ A ∧ a.2 ∈ A) ∧ a.1 = a.2 + h ∧
      a.1.gcd a.2 = g ∧ g ∣ a.1 ∧ g ∣ a.2 ∧ g ∣ h := by
  obtain ⟨hgap, hg⟩ := mem_filter.mp ha
  obtain ⟨hm, hk⟩ := mem_filter.mp hgap
  have h1 : g ∣ a.1 := hg ▸ Nat.gcd_dvd_left _ _
  have h2 : g ∣ a.2 := hg ▸ Nat.gcd_dvd_right _ _
  exact ⟨mem_product.mp hm, hk, hg, h1, h2, (Nat.dvd_add_iff_right h2).mpr (hk ▸ h1)⟩

private theorem gapGcdBin_card_le_frozen {X H h g : ℕ} {A : Finset ℕ}
    (hA : A ⊆ frozenShortStock X H) (hg : g ∈ frozenShortStock X H) :
    (gapGcdBin A h g).card ≤
      (coprimeGapWitnesses (frozenShortStock X (H / g)) (h / g)).card := by
  have hg0 := (mem_stock.mp (mem_frozenShortStock.mp hg).1).1.1
  let f (a : ℕ × ℕ) := (a.1 / g, a.2 / g)
  have hi : Set.InjOn f (gapGcdBin A h g) := by
    intro a ha b hb he
    obtain ⟨_, _, _, ha1, ha2, _⟩ := gapGcdBin_data ha
    obtain ⟨_, _, _, hb1, hb2, _⟩ := gapGcdBin_data hb
    apply Prod.ext
    · simpa only [f, Nat.mul_div_cancel' ha1, Nat.mul_div_cancel' hb1] using
        congrArg (fun c : ℕ × ℕ => g * c.1) he
    · simpa only [f, Nat.mul_div_cancel' ha2, Nat.mul_div_cancel' hb2] using
        congrArg (fun c : ℕ × ℕ => g * c.2) he
  rw [← card_image_of_injOn hi]
  apply card_le_card
  intro ab hab
  obtain ⟨a, ha, rfl⟩ := mem_image.mp hab
  obtain ⟨⟨haA, hbA⟩, hh, he, ha1, ha2, hgh⟩ := gapGcdBin_data ha
  obtain ⟨haX, haH⟩ := mem_frozenShortStock.mp (hA haA)
  obtain ⟨hbX, hbH⟩ := mem_frozenShortStock.mp (hA hbA)
  refine mem_coprimeGapWitnesses.mpr ⟨⟨mem_frozenShortStock.mpr
    ⟨stock_of_dvd haX (Nat.div_dvd_of_dvd ha1), Nat.div_le_div_right haH⟩,
    mem_frozenShortStock.mpr
      ⟨stock_of_dvd hbX (Nat.div_dvd_of_dvd ha2), Nat.div_le_div_right hbH⟩⟩, ?_, ?_⟩
  · change a.1 / g = a.2 / g + h / g
    apply Nat.eq_of_mul_eq_mul_left hg0
    rw [Nat.mul_add, Nat.mul_div_cancel' ha1, Nat.mul_div_cancel' ha2,
      Nat.mul_div_cancel' hgh, hh]
  · change (a.1 / g).Coprime (a.2 / g)
    rw [← he]
    exact Nat.coprime_div_gcd_div_gcd (he.symm ▸ hg0)

private theorem sum_coprimeGapWitnesses_card_le (A : Finset ℕ) (H : ℕ) :
    (∑ h ∈ Ioc 0 H, (coprimeGapWitnesses A h).card) ≤ A.card ^ 2 := by
  let f (a : ℕ × ℕ) := a.1 - a.2
  have hsub (h : ℕ) : coprimeGapWitnesses A h ⊆ (A.product A).filter (fun a => f a = h) := by
    intro a ha
    obtain ⟨hm, he, _⟩ := mem_coprimeGapWitnesses.mp ha
    exact mem_filter.mpr ⟨mem_product.mpr hm, by simp [f, he]⟩
  calc
    _ ≤ ∑ h ∈ Ioc 0 H, ((A.product A).filter (fun a => f a = h)).card :=
      sum_le_sum fun h _ => card_le_card (hsub h)
    _ = ((A.product A).filter (fun a => f a ∈ Ioc 0 H)).card := by
      have hmap : Set.MapsTo f ((A.product A).filter (fun a => f a ∈ Ioc 0 H)) (Ioc 0 H) :=
        fun _ ha => (mem_filter.mp ha).2
      rw [card_eq_sum_card_fiberwise hmap]
      apply sum_congr rfl
      intro h hh
      congr 1
      ext a
      simp only [mem_filter]
      exact ⟨fun ha => ⟨⟨ha.1, ha.2 ▸ hh⟩, ha.2⟩, fun ha => ⟨ha.1.1, ha.2⟩⟩
    _ ≤ _ := by simpa [card_product, sq] using card_filter_le (A.product A) (fun a => f a ∈ Ioc 0 H)

private theorem primeSupportWeight_le_divisors {n : ℕ} (hn : n ≠ 0) :
    2 ^ n.primeFactors.card ≤ n.divisors.card := by
  rw [Nat.card_divisors hn, ← prod_const]
  exact prod_le_prod fun p hp => by
    have hpF : p ∈ n.factorization.support := by simpa using hp
    have hp0 := Finsupp.mem_support_iff.mp hpF
    omega

/-- The sum over actual primitive positive gap rows. One pays the
true strict receiver once, and pays the coincident rows separately. -/
theorem sum_coprimeGapWitnesses_sq_le (A : Finset ℕ) (H D : ℕ)
    (hA : ∀ a ∈ A, 0 < a ∧ a ≤ H)
    (hD : ∀ n ∈ Ioc 0 H, n.divisors.card ≤ D) :
    (∑ h ∈ Ioc 0 H, (coprimeGapWitnesses A h).card ^ 2) ≤
      D ^ 2 * A.card ^ 2 + D * crossCoprimeGapEnergy H A := by
  have hs (h : ℕ) : (coprimeGapWitnesses A h).card ^ 2 ≤
      D ^ 2 * (coprimeGapWitnesses A h).card + D * (crossCoprimeGapComparisons A h).card := by
    refine (coprimeGapWitnesses_sq_le_crossCoprime A h fun a ha => (hA a ha).1).trans ?_
    apply add_le_add
    · rw [show D ^ 2 * (coprimeGapWitnesses A h).card =
        ∑ _ ∈ coprimeGapWitnesses A h, D ^ 2 by simp [mul_comm]]
      apply sum_le_sum
      intro a ha
      obtain ⟨⟨ha1, ha2⟩, _, _⟩ := mem_coprimeGapWitnesses.mp ha
      rw [pow_add, sq]
      exact Nat.mul_le_mul
        ((primeSupportWeight_le_divisors (hA _ ha1).1.ne').trans
          (hD _ (mem_Ioc.mpr (hA _ ha1))))
        ((primeSupportWeight_le_divisors (hA _ ha2).1.ne').trans
          (hD _ (mem_Ioc.mpr (hA _ ha2))))
    · rw [show D * (crossCoprimeGapComparisons A h).card =
        ∑ _ ∈ crossCoprimeGapComparisons A h, D by simp [mul_comm]]
      apply sum_le_sum
      intro ab hab
      obtain ⟨ha, hb, hne⟩ := mem_offDiag.mp (mem_filter.mp hab).1
      obtain ⟨⟨ha1, _⟩, hea, _⟩ := mem_coprimeGapWitnesses.mp ha
      obtain ⟨⟨hb1, _⟩, heb, _⟩ := mem_coprimeGapWitnesses.mp hb
      have hn : ab.1.1 ≠ ab.2.1 := fun he => hne (Prod.ext he (by omega))
      have hbds : 0 < (((ab.1.1 : ℤ) - ab.2.1).natAbs) ∧
          (((ab.1.1 : ℤ) - ab.2.1).natAbs) ≤ H := by
        have haH := (hA _ ha1).2
        have hbH := (hA _ hb1).2
        omega
      exact hD _ (mem_Ioc.mpr hbds)
  calc
    _ ≤ ∑ h ∈ Ioc 0 H, (D ^ 2 * (coprimeGapWitnesses A h).card +
        D * (crossCoprimeGapComparisons A h).card) := sum_le_sum fun h _ => hs h
    _ = D ^ 2 * (∑ h ∈ Ioc 0 H, (coprimeGapWitnesses A h).card) +
        D * crossCoprimeGapEnergy H A := by
          rw [sum_add_distrib, ← mul_sum, ← mul_sum, crossCoprimeGapEnergy]
    _ ≤ _ := Nat.add_le_add_right
      (Nat.mul_le_mul_left _ (sum_coprimeGapWitnesses_card_le A H)) _

/-- For each genuine nonzero old gap, exact gcd bins only use its divisors. -/
private theorem gapRep_sq_le_frozen {X H h D : ℕ} {A : Finset ℕ}
    (hA : A ⊆ frozenShortStock X H) (hh : h ≠ 0) (hD : h.divisors.card ≤ D) :
    (gapRep A h) ^ 2 ≤ D * ∑ g ∈ frozenShortStock X H,
      if g ∣ h then (coprimeGapWitnesses (frozenShortStock X (H/g)) (h/g)).card ^ 2
      else 0 := by
  have hm : Set.MapsTo (fun a : ℕ × ℕ => a.1.gcd a.2) (gapPairs A h) h.divisors := by
    intro a ha
    exact Nat.mem_divisors.mpr ⟨(gapGcdBin_data
      (show a ∈ gapGcdBin A h (a.1.gcd a.2) from mem_filter.mpr ⟨ha, rfl⟩)).2.2.2.2.2, hh⟩
  have hcard := card_eq_sum_card_fiberwise hm
  change gapRep A h = ∑ g ∈ h.divisors, (gapGcdBin A h g).card at hcard
  have hcs := sum_sq_le_sum_mul_sum_of_sq_le_mul h.divisors
    (r := fun g => (gapGcdBin A h g).card) (f := fun _ => (1 : ℕ))
    (g := fun g => (gapGcdBin A h g).card ^ 2)
    (by intros; norm_num) (by intros; exact Nat.zero_le _) (by intros; simp)
  simp only [sum_const, nsmul_eq_mul, mul_one, ← hcard] at hcs
  have henlarge : ∑ g ∈ h.divisors, (gapGcdBin A h g).card ^ 2 ≤
      ∑ g ∈ frozenShortStock X H,
        if g ∣ h then (coprimeGapWitnesses (frozenShortStock X (H/g)) (h/g)).card ^ 2 else 0 := by
    let S := (frozenShortStock X H).filter (· ∣ h)
    have hsubset : S ⊆ h.divisors := fun g hg => Nat.mem_divisors.mpr ⟨(mem_filter.mp hg).2, hh⟩
    have hzero : ∀ g ∈ h.divisors, g ∉ S → (gapGcdBin A h g).card ^ 2 = 0 := by
      intro g hg hgS
      have he : gapGcdBin A h g = ∅ := by
        apply eq_empty_iff_forall_notMem.mpr
        intro a ha
        obtain ⟨⟨haA, _⟩, _, _, hga, _, hgh⟩ := gapGcdBin_data ha
        obtain ⟨haX, haH⟩ := mem_frozenShortStock.mp (hA haA)
        have hgH := (Nat.le_of_dvd (mem_stock.mp haX).1.1 hga).trans haH
        exact hgS (mem_filter.mpr ⟨mem_frozenShortStock.mpr ⟨stock_of_dvd haX hga, hgH⟩, hgh⟩)
      simp [he]
    rw [← sum_subset hsubset hzero, ← sum_filter]
    apply sum_le_sum
    intro g hg
    exact Nat.pow_le_pow_left (gapGcdBin_card_le_frozen hA (mem_filter.mp hg).1) _
  exact hcs.trans (Nat.mul_le_mul hD henlarge)

private theorem sum_shortGap_dilates_le {X H g : ℕ} (hg : g ∈ frozenShortStock X H) :
    (∑ h ∈ Ioc 0 H, if g ∣ h then
      (coprimeGapWitnesses (frozenShortStock X (H/g)) (h/g)).card ^ 2 else 0) ≤
      ∑ k ∈ Ioc 0 (H/g), (coprimeGapWitnesses (frozenShortStock X (H/g)) k).card ^ 2 := by
  classical
  rw [← sum_filter]
  let S := (Ioc 0 H).filter (g ∣ ·)
  have hg0 := (mem_stock.mp (mem_frozenShortStock.mp hg).1).1.1
  have hI : Set.InjOn (fun h : ℕ => h/g) S := by
    intro a ha b hb he
    have had := (mem_filter.mp ha).2
    have hbd := (mem_filter.mp hb).2
    simpa only [Nat.mul_div_cancel' had, Nat.mul_div_cancel' hbd] using
      congrArg (fun k : ℕ => g*k) he
  have hs : S.image (fun h => h / g) ⊆ Ioc 0 (H/g) := by
    intro k hk
    obtain ⟨h, hh, rfl⟩ := mem_image.mp hk
    obtain ⟨hi, hd⟩ := mem_filter.mp hh
    obtain ⟨hh0, hhH⟩ := mem_Ioc.mp hi
    exact mem_Ioc.mpr ⟨Nat.div_pos (Nat.le_of_dvd hh0 hd) hg0, Nat.div_le_div_right hhH⟩
  calc
    _ = ∑ k ∈ S.image (fun h => h / g),
        (coprimeGapWitnesses (frozenShortStock X (H/g)) k).card ^ 2 := (sum_image hI).symm
    _ ≤ _ := sum_le_sum_of_subset_of_nonneg hs (by intros; exact Nat.zero_le _)

/-- The finite fixed-cutoff comparison. The only remaining non-diagonal
term is the true strict cross-coprime receiver, with the exact shortened
heights. `D` uniformly bounds the divisor count of nonzero integers up
to `H`; it is never applied to zero. -/
theorem energy_le_frozenCrossCoprime {X H D : ℕ} {A : Finset ℕ}
    (hA : A ⊆ frozenShortStock X H)
    (hD : ∀ n ∈ Ioc 0 H, n.divisors.card ≤ D) :
    energy H A ≤ A.card ^ 2 + 2 * D *
      ∑ g ∈ frozenShortStock X H,
        (D ^ 2 * (frozenShortStock X (H/g)).card ^ 2 +
          D * crossCoprimeGapEnergy (H/g) (frozenShortStock X (H/g))) := by
  rw [energy_eq_gap H A (fun _ ha => (mem_frozenShortStock.mp (hA ha)).2)]
  have hb : (∑ h ∈ Ioc 0 H, (gapRep A h) ^ 2) ≤
      D * ∑ g ∈ frozenShortStock X H,
        (D ^ 2 * (frozenShortStock X (H/g)).card ^ 2 +
          D * crossCoprimeGapEnergy (H/g) (frozenShortStock X (H/g))) := by
    calc
      _ ≤ ∑ h ∈ Ioc 0 H, D * ∑ g ∈ frozenShortStock X H,
          if g ∣ h then (coprimeGapWitnesses (frozenShortStock X (H/g)) (h/g)).card ^ 2
          else 0 :=
        sum_le_sum fun h hh => gapRep_sq_le_frozen hA (mem_Ioc.mp hh).1.ne' (hD h hh)
      _ = D * ∑ g ∈ frozenShortStock X H, ∑ h ∈ Ioc 0 H,
          if g ∣ h then (coprimeGapWitnesses (frozenShortStock X (H/g)) (h/g)).card ^ 2
          else 0 := by rw [← mul_sum, sum_comm]
      _ ≤ _ := by
        apply Nat.mul_le_mul_left
        apply sum_le_sum
        intro g hg
        refine (sum_shortGap_dilates_le hg).trans (sum_coprimeGapWitnesses_sq_le _ _ D ?_ ?_)
        · intro a ha
          exact ⟨(mem_stock.mp (mem_frozenShortStock.mp ha).1).1.1, (mem_frozenShortStock.mp ha).2⟩
        · intro n hn
          exact hD n (mem_Ioc.mpr ⟨(mem_Ioc.mp hn).1, (mem_Ioc.mp hn).2.trans (Nat.div_le_self _ _)⟩)
  rw [mul_assoc]
  exact Nat.add_le_add_left (Nat.mul_le_mul_left 2 hb) _

end FrozenReduction

section AsymptoticInterface

private theorem frozenShortStock_card_le_mass {X U : ℕ} (hU : 0 < U)
    {s : ℝ} (hs : 0 ≤ s) :
    ((frozenShortStock X U).card : ℝ) ≤ (U : ℝ) ^ s * mass X s := by
  have hU' : (0 : ℝ) < U := by exact_mod_cast hU
  have hw : ((frozenShortStock X U).card : ℝ) * (U : ℝ) ^ (-s) ≤ mass X s := by
    calc
      _ = ∑ _ ∈ frozenShortStock X U, (U : ℝ) ^ (-s) := by simp
      _ ≤ ∑ a ∈ frozenShortStock X U, (a : ℝ) ^ (-s) := by
        apply sum_le_sum
        intro a ha
        obtain ⟨haX, haU⟩ := mem_frozenShortStock.mp ha
        exact Real.rpow_le_rpow_of_nonpos
          (by exact_mod_cast (mem_stock.mp haX).1.1) (by exact_mod_cast haU) (neg_nonpos.mpr hs)
      _ ≤ mass X s := sum_le_sum_of_subset_of_nonneg
        (fun _ ha => (mem_frozenShortStock.mp ha).1) (by intros; positivity)
  have hb := mul_le_mul_of_nonneg_left hw ((Real.rpow_pos_of_pos hU' s).le)
  rw [← mul_assoc, mul_comm ((U : ℝ) ^ s), mul_assoc,
    ← Real.rpow_add hU', show s + -s = 0 by ring, Real.rpow_zero, mul_one] at hb
  exact hb

set_option maxHeartbeats 1000000 in
/-- An unweighted bound on the actual strict cross-coprime same-difference
counts suffices for S01. The `X^ε` loss is allowed uniformly at the genuine
shorter heights; the prime cutoff never changes. The hypothesis is not
proved by this theorem. -/
theorem frozenGoal_of_crossCoprime_bound (β : ℝ)
    (hβ : 2 / 3 < β) (hβ' : β < 3 / 4)
    (hb : ∀ ε : ℝ, 0 < ε → ∃ X₁ : ℕ, ∀ X : ℕ, X₁ ≤ X →
      ∀ H : ℕ, H ≤ X →
        (crossCoprimeGapEnergy H (frozenShortStock X H) : ℝ) ≤
          (X : ℝ) ^ ε * (H : ℝ) ^ β) : FrozenGoal := by
  classical
  let ε : ℝ := (3/4 - β) / 12
  let s : ℝ := (β / 2 + 1/3) / 2
  have hε : 0 < ε := by unfold ε; linarith
  have hs : 1/3 < s := by unfold s; linarith
  have hs₂ : s * 2 < β := by unfold s; linarith
  obtain ⟨X₁, hc⟩ := hb ε hε
  obtain ⟨X₂, hD⟩ := card_divisors_subpower ε hε
  obtain ⟨X₃, hms⟩ := mass_subpower s hs (by linarith) ε hε
  obtain ⟨X₄, hmβ⟩ := mass_subpower β (by linarith) (by linarith) ε hε
  have hgoal : ∃ C δ : ℝ, 0 < C ∧ 0 < δ ∧ δ < (1/12 : ℝ) ∧
      ∃ X₀ : ℕ, 4 ≤ X₀ ∧ ∀ X : ℕ, X₀ ≤ X →
      (energy X (dyadic X) : ℝ) ≤ C * (X : ℝ) ^ ((3/4 : ℝ) - δ) := by
    refine ⟨5, 6*ε, by positivity, by positivity, ?_,
      max 4 (max X₁ (max X₂ (max X₃ X₄))), by omega, ?_⟩
    · unfold ε
      linarith
    intro X hX
    have hX0 : (0 : ℝ) < X := by exact_mod_cast (show 0 < X by omega)
    have hX1 : (1 : ℝ) ≤ X := by exact_mod_cast (show 1 ≤ X by omega)
    let Z : ℝ := (X : ℝ) ^ ε
    let T : ℝ := (X : ℝ) ^ β
    let D : ℕ := ⌊Z⌋₊
    have hZ : 1 ≤ Z := Real.one_le_rpow hX1 hε.le
    have hT : 0 ≤ T := by unfold T; positivity
    have hDz : (D : ℝ) ≤ Z := Nat.floor_le (by linarith)
    have hDreal : ∀ n ∈ Ioc 0 X, n.divisors.card ≤ D := by
      intro n hn
      exact Nat.le_floor (hD X (by omega) n (by have := (mem_Ioc.mp hn).2; omega))
    let A := dyadic X
    have hA : A ⊆ frozenShortStock X X := by
      intro a ha
      have ha' := dyadic_subset_stock X ha
      exact mem_frozenShortStock.mpr ⟨ha', (mem_stock.mp ha').1.2⟩
    have hsize (U : ℕ) (hU : 0 < U) :
        ((frozenShortStock X U).card : ℝ) ^ 2 ≤ (U : ℝ) ^ β * Z ^ 2 := by
      have hU' : (1 : ℝ) ≤ U := by exact_mod_cast (show 1 ≤ U by omega)
      have ha := (frozenShortStock_card_le_mass (X := X) hU (show 0 ≤ s by linarith)).trans
        (mul_le_mul_of_nonneg_left (hms X (by omega)) (by positivity))
      calc
        _ ≤ ((U : ℝ) ^ s * Z) ^ 2 := pow_le_pow_left₀ (by positivity) ha _
        _ = (U : ℝ) ^ (s * 2) * Z ^ 2 := by
          rw [mul_pow, ← Real.rpow_mul_natCast (show 0 ≤ (U : ℝ) by positivity)]
          norm_num
        _ ≤ _ := mul_le_mul_of_nonneg_right (Real.rpow_le_rpow_of_exponent_le hU' hs₂.le) (by positivity)
    have ha : (A.card : ℝ) ^ 2 ≤ T * Z ^ 2 :=
      (pow_le_pow_left₀ (by positivity) (by exact_mod_cast card_le_card hA) _).trans
        (hsize X (by omega))
    have hterm (g : ℕ) (hg : g ∈ frozenShortStock X X) :
        (D : ℝ) ^ 2 * ((frozenShortStock X (X/g)).card : ℝ) ^ 2 +
          (D : ℝ) * (crossCoprimeGapEnergy (X/g) (frozenShortStock X (X/g)) : ℝ) ≤
            2 * T * Z ^ 4 * (g : ℝ) ^ (-β) := by
      obtain ⟨hgX, hgH⟩ := mem_frozenShortStock.mp hg
      have hg0 := (mem_stock.mp hgX).1.1
      have hdiv : 0 < X/g := Nat.div_pos hgH hg0
      have hdiv' : (↑(X/g : ℕ) : ℝ) ^ β ≤ T * (g : ℝ) ^ (-β) := by
        refine (Real.rpow_le_rpow (by positivity) Nat.cast_div_le (by linarith)).trans ?_
        rw [Real.div_rpow (by positivity) (by positivity), Real.rpow_neg (by positivity),
          div_eq_mul_inv]
      have h₁ : (D : ℝ)^2 ≤ Z^2 := pow_le_pow_left₀ (by positivity) hDz _
      have h₂ : (crossCoprimeGapEnergy (X/g) (frozenShortStock X (X/g)) : ℝ) ≤
          Z * ((X/g : ℕ) : ℝ)^β := hc X (by omega) _ (Nat.div_le_self _ _)
      have hpower : Z ^ 2 ≤ Z ^ 4 := by nlinarith [sq_nonneg (Z - 1), sq_nonneg (Z^2 - 1)]
      let W : ℝ := ((X/g : ℕ) : ℝ)^β
      have hW : 0 ≤ W := by unfold W; positivity
      calc
        _ ≤ Z ^ 2 * (W * Z ^ 2) + Z * (Z * W) :=
          add_le_add (mul_le_mul h₁ (hsize _ hdiv) (by positivity) (by positivity))
            (mul_le_mul hDz h₂ (by positivity) (by linarith))
        _ = (Z^4 + Z^2) * W := by ring
        _ ≤ (2 * Z^4) * (T * (g : ℝ) ^ (-β)) :=
          mul_le_mul (by linarith) hdiv' hW (by positivity)
        _ = _ := by ring
    have hsum :
        (∑ g ∈ frozenShortStock X X,
          ((D : ℝ) ^ 2 * ((frozenShortStock X (X/g)).card : ℝ) ^ 2 +
            (D : ℝ) * (crossCoprimeGapEnergy (X/g) (frozenShortStock X (X/g)) : ℝ))) ≤
          2 * T * Z^5 := by
      have hsK : ∑ g ∈ frozenShortStock X X, (g : ℝ)^(-β) ≤ Z :=
        (sum_le_sum_of_subset_of_nonneg (fun _ h => (mem_frozenShortStock.mp h).1)
          (fun _ _ _ => Real.rpow_nonneg (by positivity) _) :
          (∑ g ∈ frozenShortStock X X, (g : ℝ)^(-β)) ≤ mass X β).trans (hmβ X (by omega))
      calc
        _ ≤ ∑ g ∈ frozenShortStock X X, 2 * T * Z^4 * (g : ℝ)^(-β) := sum_le_sum hterm
        _ ≤ (2 * T * Z^4) * Z := by
          rw [← mul_sum]
          exact mul_le_mul_of_nonneg_left hsK (by positivity)
        _ = _ := by ring
    have hE := energy_le_frozenCrossCoprime hA hDreal
    have hEr : (energy X A : ℝ) ≤ (A.card : ℝ)^2 + 2 * (D : ℝ) *
        ∑ g ∈ frozenShortStock X X, ((D : ℝ)^2 * ((frozenShortStock X (X/g)).card : ℝ)^2 +
          (D : ℝ) * (crossCoprimeGapEnergy (X/g) (frozenShortStock X (X/g)) : ℝ)) := by
      exact_mod_cast hE
    have hz₂ : Z^2 ≤ Z^6 := by
      have hz4 : 1 ≤ Z^4 := one_le_pow₀ hZ
      calc Z^2 = Z^2 * 1 := (mul_one _).symm
      _ ≤ Z^2 * Z^4 := mul_le_mul_of_nonneg_left hz4 (sq_nonneg _)
      _ = Z^6 := by ring
    have hS0 :
        0 ≤ ∑ g ∈ frozenShortStock X X,
          ((D : ℝ)^2 * ((frozenShortStock X (X/g)).card : ℝ)^2 +
            (D : ℝ) * (crossCoprimeGapEnergy (X/g) (frozenShortStock X (X/g)) : ℝ)) :=
      sum_nonneg fun _ _ => add_nonneg
        (mul_nonneg (sq_nonneg _) (sq_nonneg _))
        (mul_nonneg (Nat.cast_nonneg _) (Nat.cast_nonneg _))
    have hscale : 2 * (D : ℝ) ≤ 2 * Z := mul_le_mul_of_nonneg_left hDz (by norm_num)
    have hscale0 : 0 ≤ 2 * Z := mul_nonneg (by norm_num) (by linarith only [hZ])
    calc
      _ ≤ T * Z^2 + 2 * Z * (2 * T * Z^5) :=
        hEr.trans (add_le_add ha (mul_le_mul hscale hsum hS0 hscale0))
      _ ≤ T * Z^6 + 2 * Z * (2 * T * Z^5) :=
        add_le_add (mul_le_mul_of_nonneg_left hz₂ hT) le_rfl
      _ = 5 * T * Z ^ 6 := by ring
      _ = _ := by
        unfold T Z
        rw [← Real.rpow_mul_natCast hX0.le, mul_assoc, ← Real.rpow_add hX0]
        congr 1
        apply congrArg ((X : ℝ) ^ ·)
        unfold ε
        norm_num
        ring
  have hdy (X : ℕ) :
      (Ioc (X / 2) X).filter (fun n : ℕ => Even n ∧ ∀ q ∈ n.primeFactors,
        (q : ℝ) ^ (2 : ℕ) ≤ (Real.log (X : ℝ)) ^ (3 : ℕ)) = dyadic X := by
    ext n
    simp [dyadic, Smooth]
  unfold FrozenGoal
  dsimp only
  simp_rw [hdy, Real.rpow_eq_pow]
  change ∃ C δ : ℝ, 0 < C ∧ 0 < δ ∧ δ < (1/12 : ℝ) ∧
      ∃ X₀ : ℕ, 4 ≤ X₀ ∧ ∀ X : ℕ, X₀ ≤ X →
      (energy X (dyadic X) : ℝ) ≤ C * (X : ℝ) ^ ((3/4 : ℝ) - δ)
  exact hgoal

end AsymptoticInterface

end GoldbachResearch.SmoothEnergy
