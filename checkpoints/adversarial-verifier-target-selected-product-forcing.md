# Adversarial verifier — target-selected common-selector product forcing survives, with a cleaner zero-score completion

**Audited main:** notes/five-root-target-selected-product-forcing.md.  
**Status:** the general product-forcing proposition and the score-row specialization are correct. The zero lower-score case can be paid directly by the uniform exact pair-score fibre theorem; no separate signed-clean assumption is needed.

## 1. Product forcing itself is exact

For one completed target \(T\), suppose distinct primes
\[
p\in\mathcal P(T)
\]
all divide one exact integer
\[
F(T)\in\mathbf Z,\qquad |F(T)|\le CM^D.
\]

Then
\[
R(T):=\prod_{p\in\mathcal P(T)}p
\mid F(T).
\]

If
\[
R(T)>CM^D,
\]
the only possibility is
\[
\boxed{F(T)=0.}
\]

This argument is independent of when the primes were selected. It therefore genuinely bypasses the prime-selection entropy obstruction **provided all factors divide the same exact selector**.

## 2. Score-row specialization is correctly scaled

For the depressed cubic
\[
f(x)=x^3+\kappa x,
\]
the exact target upper-score translation
\[
U=f(a)+f(d)-S
\]
has height
\[
|U|\ll_P M^3.
\]

Every genuine row prime for which the target upper pair shares the source score row divides this same \(U\).

Thus a target-dependent product
\[
R\gg_P M^3
\]
forces
\[
f(a)+f(d)=S.
\]

After the fifth root \(a\) is exposed, this leaves at most three residue/integer candidates for \(d\) before physical restrictions.

The target lower exact pair score is then fixed:
\[
f(b)+f(c)=S-t.
\tag{1}
\]

## 3. The zero case in (1) is already uniformly paid

The score-row note routes \(S-t=0\) through a reflected/signed-clean discussion.

A stronger repository theorem is already available:
\[
\boxed{
\sup_C
\#\{(u,v)\in A^2:P(u)+P(v)=C\}
\le M^{o(1)}.
}
\tag{2}
\]

This is the uniform exact pair-score fibre checkpoint in C08.

Its proof explicitly handles the unique transformed zero score. After the fixed affine depression, the zero equation factors as
\[
(X+Y)(X^2-XY+Y^2+\kappa)=0.
\]

On the physical positive integer interval:

- \(X+Y=0\) becomes
  \[
  u+v=-2b/(3a),
  \]
  one fixed constant, hence \(O_P(1)\) ordered positive integer pairs;
- the quadratic component is a fixed positive-definite norm equation and also has \(O_P(1)\) integer solutions.

Therefore (2) is valid uniformly, including \(C=0\).

So once \(d\) is fixed by the forced upper equality, the lower pair \((b,c)\) has \(M^{o(1)}\) choices **with no exceptional pair-score branch**.

The score-row product terminal is consequently cleaner than stated:
\[
\boxed{
R\gg M^3
\Longrightarrow
M^{o(1)}\text{ completions per five-root prefix}.
}
\]

## 4. Sharp scope: one prime per target is still useless

The surviving proposition must not be weakened to
\[
\text{many targets each carry a useful prime}
\Longrightarrow
\text{few targets}.
\]

Forcing uses the divisibility
\[
\prod p_i\mid F(T)
\]
for one **fixed completion \(T\)**.

Distinct primes attached to different completions do not multiply.

Likewise, primes dividing different transformed selectors
\[
F_1(T),F_2(T),\ldots
\]
cannot be multiplied unless a bounded prefix-defined selector menu is first paid.

This preserves the selection-entropy no-go.

## 5. Critical-height thresholds

At
\[
M\asymp n^2:
\]

- a cubic-height selector \(O(M^3)\) requires product \(>n^6\); seven comparable root-scale \(n\)-primes give robust room;
- an ordinary raw selector \(O(M)\) needs product \(>n^2\); two root-scale primes are only threshold-scale and need constant slack, while three robustly force;
- a quadratic selector \(O(M^2)\) needs product \(>n^4\); five root-scale primes robustly force.

The exact integer height, rather than the number of available prime labels, is the relevant exponent ledger.

## 6. Verifier verdict

**SURVIVES**

- target-selected common-selector product forcing;
- score-row selector \(U=f(a)+f(d)-S\);
- the five-root projected terminal after \(R>M^3\);
- answer-selected primes are legal when they all divide the same selector.

**STRENGTHENED**

- the lower pair-score zero case is uniformly \(M^{o(1)}\); no signed-clean escape hatch is required.

**FALSE SHORTCUTS**

- multiply primes that belong to different target completions;
- multiply primes dividing different selectors without a paid selector menu;
- count the number of genuine primes instead of their product relative to selector height;
- use a target-selected prime as a prefix-known CRT measurement.

**OPEN SUPPLIER**

The current physical frontier still lacks a power-dense mechanism putting enough distinct primes on one low-degree exact raw selector in the generic p-score-unit branch.

No scalar-eighth closure is claimed.
