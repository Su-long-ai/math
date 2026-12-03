# Adversarial verifier — p-active five-root strip supplier survives, but only as a scoped projected-pair terminal

**Audited main:** 6bbdfe0687a11d29354a2d479b093ead547a49cc and historical C08 p/q support grid.  
**Status:** arithmetic recovery is correct on the stated p-active branch. The synchronized grid does not force that branch, and the projected-pair count cannot be lifted back to arbitrary strip/rectangle preimages without paying their multiplicity.

---

## 1. The p-active arithmetic implication is correctly typed

For the depressed cubic normalization, main uses
\[
\Lambda(T)=27a^2T-2\delta,
\]
so \(\Lambda\) is affine in the exact pair score.

On a synchronized strip the four upper scores are
\[
S+r,\qquad p\mid r,
\]
and the lower scores are
\[
S+r-h,\qquad p\mid r,\quad p\nmid h.
\]

Therefore
\[
p\mid\Lambda(S+r-\epsilon h)
\quad\Longleftrightarrow\quad
p\mid\Lambda(S-\epsilon h)
\tag{1}
\]
for \(\epsilon\in\{0,1\}\).

Thus if a displayed upper/lower divisor code is genuinely p-divisible, the first true quartet reads a nonzero polynomial-height integer carrying that same \(p\). No quotient phase or post-hoc prime choice is inserted.

This part **SURVIVES**.

---

## 2. Five actual roots then recover the second strip record at critical height

Expose one actual positive root \(a'\) of a second record on the same p-score row.

The unknown positive root \(w'\) satisfies
\[
P(w')\equiv S-P(a')\pmod p.
\]

Since the leading cubic coefficient is a p-unit, there are at most three residue classes for \(w'\). Hence on a height interval of length \(O(M)\),
\[
\#w'=O(1+M/p).
\tag{2}
\]

At the historical p-active scale
\[
p\asymp M\asymp n^2,
\]
this is \(O(1)\).

For each \(w'\), the opposite true pair has fixed exact **sum score**
\[
P(b')+P(c')=C'.
\]

The exact factorization
\[
\Lambda(C')
=
(X_{\rm dep}+Y_{\rm dep})
\bigl(
X_{\rm dep}^2-X_{\rm dep}Y_{\rm dep}+Y_{\rm dep}^2+\kappa
\bigr)
\tag{3}
\]
then leaves divisor-many pair sums when \(\Lambda(C')\ne0\), and each sum fixes the product and hence the unordered pair up to bounded multiplicity.

The zero case is correctly split into the opposite-sum component and the fixed definite quadratic component rather than being passed through a divisor bound for zero.

Therefore the five-root projected-pair terminal
\[
M^{o(1)}n^5
\]
is consistent with the true old-prime scale and original physical roots.

This part **SURVIVES**.

---

## 3. The synchronized p/q grid does not force p-activity

The historical p/q support theorem says only:

- p-divisible divisor codes, **if present**, lie in one horizontal role row;
- q-divisible divisor codes, **if present**, lie in one vertical record column.

It does not assert that p occurs.

Indeed, because \(27a^2\) is invertible modulo \(p\),
\[
\Lambda(T)\equiv0\pmod p
\]
has one unique score residue
\[
T_p^*.
\]

Let the two genuine strip p-row residues be \(i\ne i'\). If
\[
i\ne T_p^*,
\qquad
i'\ne T_p^*,
\tag{4}
\]
then every upper and lower \(\Lambda\)-value in the strip is a p-unit.

All p/q grid axioms may still hold:
\[
p\nmid h,\qquad
q\mid h,\qquad
p\mid U,V,
\]
with four distinct q-columns.

Thus there is an exact modular countermodel to the overstatement
\[
\text{synchronized p/q strip}
\Longrightarrow
\text{p-active five-root supplier}.
\]

The correct dichotomy is
\[
\boxed{
\text{p-active row: five-root projected pair is paid}
\quad\text{or}\quad
\Lambda(S),\Lambda(S-h)\in\mathbf F_p^\times.
}
\tag{5}
\]

The second p-score-unit branch remains live.

---

## 4. Projection is not a preimage count

The new terminal correctly counts the **set of projected original ordered record pairs** for which some active-strip witness exists.

That statement is stable under many witnesses mapping to the same projected pair.

It does not imply a bound for the number or reciprocal-weight mass of all strip/rectangle preimages.

Abstractly, let one projected pair \(x\) have witnesses
\[
w_1,\dots,w_K.
\]
Then
\[
|\pi(\{(x,w_j)\})|=1,
\qquad
|\{(x,w_j)\}|=K.
\tag{6}
\]

No property of the projection alone controls \(K\).

The synchronized strip has exactly this possible geometry: after two corners are fixed, a further strip column/center/path may still vary. Therefore a later proof that returns from projected pair atoms to four-corner or polarized-walk objects must provide a genuine fibre/weight bound.

Main 6bbd explicitly records this restriction, so the new theorem is correctly scoped.

---

## 5. Verifier verdict

**PROVED / SURVIVES**

- p-active score-row incidence reads the old prime from the first true quartet;
- five roots give \(O(M^{o(1)}(1+M/p))\) second records;
- at \(p\asymp M\asymp n^2\), the projected original pair set costs \(M^{o(1)}n^5\);
- the lower pair uses a true score **sum**, not an illicit difference estimate;
- the zero \(\Lambda\) branch is separated.

**FALSE if generalized**

- every synchronized p/q strip is p-active;
- the p/q support-grid theorem itself supplies a p-divisible divisor;
- the projected \(n^5\) pair bound automatically bounds synchronized rectangles/walk preimages;
- an arbitrary CP20 outer pair may be placed into the same two p-score rows without a supplied witness.

**Live complement**

The next useful adversarial target on this route is the p-score-unit branch
\[
p\nmid\Lambda(S)\Lambda(S-h),
\]
not another reproof of the p-active terminal.

No scalar-eighth closure is claimed.
