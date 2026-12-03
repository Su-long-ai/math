# Integrator checkpoint — pure-cubic exact-score rows have no extra rational isogeny lane beyond the divisor-sparse isomorphism classes

**Status: PROVED modulo standard CM class-number-one / twist classification, with an explicit reduction.**  
This pays the genus-one rational-isogeny branch for the pure cubic.

Let
\[
E_S:\ Y^2=X^3-432S^2,
\qquad
S\in\mathbf Q^\times,
\]
be the Mordell model of
\[
x^3+y^3=S.
\]

All \(E_S\) have
\[
j=0
\]
and complex multiplication by the maximal order
\[
\mathcal O_K,\qquad K=\mathbf Q(\sqrt{-3}).
\]

The field \(K\) has class number one.

A standard CM horizontal-isogeny classification gives:

> If two elliptic curves over \(\mathbf Q\) have CM by the same order
> \(\mathcal O_K\) and are \(\mathbf Q\)-isogenous, then either they are
> \(\mathbf Q\)-isomorphic or one is the \(K/\mathbf Q\) quadratic twist of
> the other.

For \(K=\mathbf Q(\sqrt{-3})\), that nontrivial twist is the \(-3\)
quadratic twist.

For a \(j=0\) short Weierstrass model
\[
E_{0,b}:y^2=x^3+b,
\]
the \(-3\) quadratic twist is the sextic twist by
\[
-27:
\qquad
E_{0,b}^{(-3)}
\simeq
E_{0,-27b}.
\]

Apply this to
\[
b_S=-432S^2.
\]

The nontrivial CM-field twist has coefficient
\[
-27b_S
=
11664S^2
>0.
\]
Every member of the exact-score family has coefficient
\[
b_T=-432T^2<0
\]
for
\[
T\in\mathbf Q^\times.
\]

Two \(j=0\) short Weierstrass curves
\[
y^2=x^3+B,
\qquad
y^2=x^3+B'
\]
are \(\mathbf Q\)-isomorphic iff
\[
B'/B\in(\mathbf Q^\times)^6.
\]

But
\[
\frac{-432T^2}{11664S^2}
=
-\frac{T^2}{27S^2}
<0,
\]
which cannot be a rational sixth power.

Therefore the nontrivial \(K\)-twist of \(E_S\) is never
\(\mathbf Q\)-isomorphic to another \(E_T\) in this family.

Hence:

\[
\boxed{
E_S\sim_{\mathbf Q}E_T
\Longrightarrow
E_S\simeq_{\mathbf Q}E_T.
}
\tag{1}
\]

Combining (1) with
\`notes/integrator-pure-cubic-homogeneous-scaling-divisor-sparsity.md\`,
for fixed nonzero exact difference
\[
T=S-h
\]
the entire rational-isogeny row-pair menu is
\[
\boxed{M^{o(1)}}.
\tag{2}
\]

Thus the pure-cubic **genus-one** exact-score correspondence branch is paid
at fixed literal \(h\), just as the nonpure genus-one branch is paid by
\(j\)-variation.

The remaining pure-cubic algebraic obstruction is therefore also
higher-genus (or a modular correspondence which has not been lifted to a
rational exact carrier).

---

## 1. Why the CM classification reduces to a twist over \(K\)

A short proof of the imported classification in the present maximal-order
case is as follows.

Let
\[
E,E'/\mathbf Q
\]
have CM by
\[
\mathcal O_K.
\]
Suppose
\[
E\sim_{\mathbf Q}E'.
\]

Restrict the isogeny to
\[
K=\mathbf Q(\sqrt{-3}).
\]
Over \(K\), all CM endomorphisms are defined.

Horizontal \(K\)-isogeny classes with CM by the fixed maximal order are
parametrized by the ideal class group
\[
\operatorname{Cl}(\mathcal O_K).
\]
Since
\[
h_K=1,
\]
that class group is trivial.

Therefore
\[
E\simeq_K E'.
\]

Since both curves are defined over \(\mathbf Q\), their \(\mathbf Q\)-twist
cocycle becomes trivial after restricting to \(G_K\).  Hence the cocycle
factors through
\[
\operatorname{Gal}(K/\mathbf Q)\simeq C_2.
\]

So the twist is either trivial or the unique nontrivial quadratic character
of \(K/\mathbf Q\), i.e. the \(-3\) quadratic twist.

This is precisely the specialized content needed here.

---

## 2. The \(-3\) twist leaves the family

For
\[
E_{0,b}:y^2=x^3+b,
\]
the quadratic twist by \(d\) is
\[
y^2=x^3+d^3b.
\]

Take
\[
d=-3.
\]
Then
\[
d^3=-27.
\]

For
\[
b=-432S^2
\]
we get
\[
b'=11664S^2.
\]

If this were \(\mathbf Q\)-isomorphic to
\[
E_T:y^2=x^3-432T^2,
\]
there would be
\[
u\in\mathbf Q^\times
\]
with
\[
-432T^2=u^6\,11664S^2.
\]

The right side is positive and the left side negative, contradiction.

Thus only the trivial twist remains.

---

## 3. Combine with the fixed-\(h\) divisor theorem

The preceding pure-cubic isomorphism checkpoint proves that
\[
E_S\simeq_{\mathbf Q}E_{S-h}
\]
forces
\[
\frac{S-h}{S}=\pm(a/b)^3
\]
and hence
\[
b^3\mp a^3\mid h.
\]

The number of such ratios and exact scores is
\[
M^{o(1)}.
\]

By (1), this is already the full rational-isogeny menu.

Therefore any polynomial-size pure-cubic exact-\(h\) **genus-one**
correspondence cannot range over polynomially many exact row pairs.

---

## 4. References / audit point

The CM classification used above is the standard class-number-one
horizontal-isogeny statement.  An explicit formulation is Proposition
4.4.1 in the 2026 thesis *Isomorphisms of Galois Representations of CM*:
same-order CM curves over \(\mathbf Q\) are \(\mathbf Q\)-isogenous iff
they are \(\mathbf Q\)-isomorphic or differ by the CM-field twist.

For \(j=0\), the identity
\[
E_{0,b}\sim_3 E_{0,-27b}
\]
and the interpretation of \(-27\) as the \(-3\) quadratic twist are also
recorded in the standard twist/isogeny literature.

C07 should independently audit this external theorem against the cited
primary CM ideal-class formalism before any final proof submission.

---

## 5. Updated common algebraic frontier

After this checkpoint:

### \(\kappa\ne0\)
genus-one native-Mellin fibre-product components are paid by bounded-degree
row-isogeny sparsity.

### \(\kappa=0\)
genus-one rational-isogeny exact-score components are paid by CM twist
classification plus the fixed-\(h\) divisor theorem.

So for **both** cubic types, once a rich synchronized exact correspondence
has been lifted to characteristic zero, the unresolved algebraic branch may
be assumed to have normalization genus at least two.

The hard remaining step is still the lift/stability theorem turning
near-critical modular/word energy into such an exact characteristic-zero
correspondence.

No scalar-eighth closure is claimed.
