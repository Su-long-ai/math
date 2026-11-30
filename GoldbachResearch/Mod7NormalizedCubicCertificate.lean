import Mathlib.Algebra.Polynomial.Eval.Defs
import Mathlib.Data.ZMod.Basic
import Mathlib.Tactic.FinCases
import Mathlib.Tactic.Ring

namespace GoldbachResearch
namespace Mod7NormalizedCubic

open Polynomial

/-- A polynomial with constant term one and degree at most three. -/
noncomputable def normalized (a b c : ZMod 7) : Polynomial (ZMod 7) :=
  1 + C a * X + C b * X ^ 2 + C c * X ^ 3

private abbrev F := ZMod 7

private structure Row where
  a : F
  b : F
  c : F

private noncomputable def Row.poly (r : Row) : Polynomial F :=
  normalized r.a r.b r.c

private def Row.value (r : Row) (x : F) : F :=
  1 + r.a * x + r.b * x ^ 2 + r.c * x ^ 3

private theorem eval_row (r : Row) (x : F) : r.poly.eval x = r.value x := by
  simp [Row.poly, normalized, Row.value]

/-- Nonconstant coefficients of the cube, stored once in each admissible pair. -/
private def Row.cubeCoeff (r : Row) : Nat → F
  | 1 => 3 * r.a
  | 2 => 3 * r.a ^ 2 + 3 * r.b
  | 3 => r.a ^ 3 + 6 * r.a * r.b + 3 * r.c
  | 4 => 3 * r.a ^ 2 * r.b + 6 * r.a * r.c + 3 * r.b ^ 2
  | 5 => 3 * r.a ^ 2 * r.c + 3 * r.a * r.b ^ 2 + 6 * r.b * r.c
  | 6 => 6 * r.a * r.b * r.c + r.b ^ 3 + 3 * r.c ^ 2
  | 7 => 3 * r.a * r.c ^ 2 + 3 * r.b ^ 2 * r.c
  | 8 => 3 * r.b * r.c ^ 2
  | 9 => r.c ^ 3
  | _ => 0

private theorem row_cube_expand (r : Row) :
    r.poly ^ 3 =
      1 + monomial 1 (r.cubeCoeff 1) + monomial 2 (r.cubeCoeff 2)
        + monomial 3 (r.cubeCoeff 3) + monomial 4 (r.cubeCoeff 4)
        + monomial 5 (r.cubeCoeff 5) + monomial 6 (r.cubeCoeff 6)
        + monomial 7 (r.cubeCoeff 7) + monomial 8 (r.cubeCoeff 8)
        + monomial 9 (r.cubeCoeff 9) := by
  simp only [Row.poly, normalized, Row.cubeCoeff, ← C_mul_X_pow_eq_monomial, map_add,
    map_mul, map_pow, map_ofNat]
  ring

private theorem coeff_row_cube (r : Row) (i : Fin 9) :
    (r.poly ^ 3).coeff (i.val + 1) = r.cubeCoeff (i.val + 1) := by
  rw [row_cube_expand]
  fin_cases i <;> simp [Polynomial.coeff_one, Row.cubeCoeff]

private def values : List F :=
  (List.finRange 7).map fun i => (i.val : F)

private theorem mem_values (x : F) : x ∈ values := by
  exact List.mem_map.mpr
    ⟨⟨x.val, ZMod.val_lt x⟩, List.mem_finRange _, ZMod.natCast_zmod_val x⟩

private def rows : List Row :=
  values.flatMap fun a => values.flatMap fun b => values.map fun c => ⟨a, b, c⟩

private theorem mem_rows (r : Row) : r ∈ rows := by
  cases r with
  | mk a b c =>
    exact List.mem_flatMap.mpr
      ⟨a, mem_values a, List.mem_flatMap.mpr
        ⟨b, mem_values b, List.mem_map.mpr ⟨c, mem_values c, rfl⟩⟩⟩

private def localRule (u v : F) : Prop :=
  ((u ^ 3 = 1) ↔ (v ^ 3 = 1)) ∧ ¬ (u ^ 3 = 0 ∧ v ^ 3 = 0)

private instance (u v : F) : Decidable (localRule u v) := by
  unfold localRule
  infer_instance

/-- The only two multisets of four cube values summing to four are all ones
and one zero with three minus ones. This small check encodes the local implication. -/
private theorem localRule_of_sum :
    ∀ u v w z : F, u ^ 3 + v ^ 3 + w ^ 3 + z ^ 3 = 4 → localRule u v := by
  decide

private def localPair (r s : Row) : Bool :=
  values.all fun x => decide (localRule (r.value x) (s.value x))

private theorem localPairs_of_eq (r s t u : Row)
    (h : r.poly ^ 3 + s.poly ^ 3 + t.poly ^ 3 + u.poly ^ 3 = 4) :
    localPair r s = true := by
  apply List.all_eq_true.mpr
  intro x _
  have h' : r.value x ^ 3 + s.value x ^ 3 + t.value x ^ 3 + u.value x ^ 3 = 4 := by
    simpa [eval_add, eval_pow, eval_row] using congrArg (Polynomial.eval x) h
  exact decide_eq_true (localRule_of_sum _ _ _ _ h')

private def Row.isZero (r : Row) : Bool :=
  decide (r.a = 0 ∧ r.b = 0 ∧ r.c = 0)

private theorem eq_one_of_isZero (r : Row) (hr : r.isZero = true) : r.poly = 1 := by
  obtain ⟨ha, hb, hc⟩ := of_decide_eq_true hr
  simp [Row.poly, normalized, ha, hb, hc]

private def coeffs (r s : Row) (negate : Bool) : List F :=
  List.ofFn fun i : Fin 9 =>
    let z := r.cubeCoeff (i.val + 1) + s.cubeCoeff (i.val + 1)
    if negate then -z else z

private theorem coeffs_of_eq (r s t u : Row)
    (h : r.poly ^ 3 + s.poly ^ 3 + t.poly ^ 3 + u.poly ^ 3 = 4) :
    coeffs r s false = coeffs t u true := by
  apply List.ofFn_inj.mpr
  funext i
  have hz : (4 : Polynomial F).coeff (i.val + 1) = 0 := by
    rw [← map_ofNat (Polynomial.C : F →+* Polynomial F) 4]
    simp
  have hc := congrArg (fun p : Polynomial F => p.coeff (i.val + 1)) h
  simp only [AddMonoidAlgebra.coeff_add, Finsupp.add_apply, coeff_row_cube, hz] at hc
  change r.cubeCoeff (i.val + 1) + s.cubeCoeff (i.val + 1) =
    -(t.cubeCoeff (i.val + 1) + u.cubeCoeff (i.val + 1))
  apply eq_neg_of_add_eq_zero_left
  simpa only [add_assoc] using hc

private structure PairData where
  positive : List F
  negative : List F
  bothZero : Bool

private def mkPair (r s : Row) : PairData :=
  ⟨coeffs r s false, coeffs r s true, r.isZero && s.isZero⟩

private def admissiblePairs : List PairData :=
  rows.flatMap fun r =>
    rows.filterMap fun s => if localPair r s then some (mkPair r s) else none

private theorem mem_admissiblePairs (r s : Row) (h : localPair r s = true) :
    mkPair r s ∈ admissiblePairs := by
  refine List.mem_flatMap.mpr ⟨r, mem_rows r, List.mem_filterMap.mpr ⟨s, mem_rows s, ?_⟩⟩
  simp [h]

-- There are 1,484 ordered admissible pairs. The signatures above are
-- computed while forming this list, not recomputed in the inner comparison.
private def checked : Bool :=
  admissiblePairs.all fun p =>
    admissiblePairs.all fun q =>
      decide (p.positive ≠ q.negative) || (p.bothZero && q.bothZero)

set_option maxRecDepth 10000 in
set_option maxHeartbeats 0 in
private theorem checked_true : checked = true := by
  native_decide

private theorem row_polys_eq_one (r s t u : Row)
    (h : r.poly ^ 3 + s.poly ^ 3 + t.poly ^ 3 + u.poly ^ 3 = 4) :
    r.poly = 1 ∧ s.poly = 1 ∧ t.poly = 1 ∧ u.poly = 1 := by
  have hswap : t.poly ^ 3 + u.poly ^ 3 + r.poly ^ 3 + s.poly ^ 3 = 4 := by
    calc
      _ = r.poly ^ 3 + s.poly ^ 3 + t.poly ^ 3 + u.poly ^ 3 := by ring
      _ = 4 := h
  have hp := mem_admissiblePairs r s (localPairs_of_eq r s t u h)
  have hq := mem_admissiblePairs t u (localPairs_of_eq t u r s hswap)
  have ht := List.all_eq_true.mp (List.all_eq_true.mp checked_true _ hp) _ hq
  have hsig : (mkPair r s).positive = (mkPair t u).negative := coeffs_of_eq r s t u h
  rw [Bool.or_eq_true] at ht
  rcases ht with hn | hb
  · exact False.elim ((of_decide_eq_true hn) hsig)
  · simp only [mkPair, Bool.and_eq_true] at hb
    exact ⟨eq_one_of_isZero r hb.1.1, eq_one_of_isZero s hb.1.2,
      eq_one_of_isZero t hb.2.1, eq_one_of_isZero u hb.2.2⟩

/-- The exact polynomial identity over the field with seven elements has no
nonconstant normalized solution. Evaluation at all seven points is used
only to prune the pairs; the final certificate uses all nine coefficients. -/
theorem four_cubes_eq_four
    (a₁ b₁ c₁ a₂ b₂ c₂ a₃ b₃ c₃ a₄ b₄ c₄ : ZMod 7)
    (h : normalized a₁ b₁ c₁ ^ 3 + normalized a₂ b₂ c₂ ^ 3
        + normalized a₃ b₃ c₃ ^ 3 + normalized a₄ b₄ c₄ ^ 3 = 4) :
    normalized a₁ b₁ c₁ = 1 ∧ normalized a₂ b₂ c₂ = 1
      ∧ normalized a₃ b₃ c₃ = 1 ∧ normalized a₄ b₄ c₄ = 1 :=
  row_polys_eq_one ⟨a₁, b₁, c₁⟩ ⟨a₂, b₂, c₂⟩ ⟨a₃, b₃, c₃⟩ ⟨a₄, b₄, c₄⟩ h

/-- Coefficient form, for applying the certificate to normalized reductions. -/
theorem normalized_eq_one_iff (a b c : ZMod 7) :
    normalized a b c = 1 ↔ a = 0 ∧ b = 0 ∧ c = 0 := by
  constructor
  · intro h
    have ha := congrArg (fun p : Polynomial (ZMod 7) => p.coeff 1) h
    have hb := congrArg (fun p : Polynomial (ZMod 7) => p.coeff 2) h
    have hc := congrArg (fun p : Polynomial (ZMod 7) => p.coeff 3) h
    simp [normalized, C_mul_X_eq_monomial, C_mul_X_pow_eq_monomial, coeff_one] at ha hb hc
    exact ⟨ha, hb, hc⟩
  · rintro ⟨rfl, rfl, rfl⟩
    simp [normalized]

end Mod7NormalizedCubic
end GoldbachResearch
