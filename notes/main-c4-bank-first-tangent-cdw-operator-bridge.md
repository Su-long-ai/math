# Bank-first tangent labels upgrade the rooted CDW star gate to operator scale

**Branch:** \`research/c4-three-switch-star-kernel-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED same-prime operator upgrade.  On the bank-first
root/score-injective short-\(C_4\) carrier, the tangent-Ceva \(PGL_2\)
measuring prime may be taken to be the already-frozen native prime
\(p_0\asymp n\), without adjoining a split critical-point coordinate.
For every fixed CDW six-root ordinary defect \(H\), the normalized star
analysis has \(M^{o(1)}\) operator norm.  Hence a defect menu of size \(J\)
followed by the centered Ceva contraction costs only
\[
M^{o(1)}J/n.
\]

This strictly supersedes the \(J\,n^{-1/2+o(1)}\) Schur estimate in
\`main-c4-three-switch-rooted-cdw-defect-schur.md\`.

The remaining tangent-Ceva cross-term obstruction must therefore use at
least \(n^{1-o(1)}\) genuine six-root defects on every exponent-relevant
role to which this refinement applies.

---

## 1. Use the bank-first prime directly on tangent slopes

The bank-first short-\(C_4\) reduction freezes

\[
p_0\asymp n,\qquad p_0\mid t_0,
\]

and a physical subset

\[
A_{p_0}\subset A
\]

on which both roots and cubic scores are globally injective modulo \(p_0\),
up to the fixed signed convention.

Every selected twelve-root hollow state lies in this same \(A_{p_0}\).

For an actual ordered chord \(e=(x,y)\), define the projective tangent label

\[
\boxed{
\tau(e)
=
[S_e:U_e]
=
[x+y:\kappa-3xy]
\in\mathbf P^1(\mathbf F_{p_0}).
}
\tag{1}
\]

The characteristic-zero tangent-Ceva relation is projective in these six
labels, so it reduces modulo every good coefficient prime.

The \(PGL_2\) Ceva graph is a statement about six points of
\(\mathbf P^1(\mathbf F_{p_0})\).  It does **not** require the
critical-point quadratic extension to split.

The split Cayley coordinate is useful for the Kummer factorization, but it
is not needed for the \(PGL_2\) centered adjacency or for the present
endpoint analysis.

---

## 2. Endpoint + projective tangent label has one physical lift

Fix a projective tangent label

\[
[S:U]\in\mathbf P^1(\mathbf F_{p_0})
\]

and one target endpoint

\[
y=a\in A_{p_0}.
\]

A compatible opposite endpoint \(x\) satisfies

\[
U(x+a)=S(\kappa-3xa).
\]

Equivalently,

\[
\boxed{
(U+3Sa)x
=
S\kappa-Ua.
}
\tag{2}
\]

If

\[
U+3Sa\ne0,
\]

equation (2) fixes \(x\bmod p_0\) uniquely.  Global root injectivity of
\(A_{p_0}\) then fixes the actual physical root \(x\) uniquely.

Suppose both sides of (2) vanish.  Then

\[
U=-3Sa
\]

and

\[
S\kappa=Ua=-3Sa^2.
\]

Since \([S:U]\) is projective, \(S\ne0\) in this simultaneous-zero case,
and therefore

\[
\boxed{
\kappa+3a^2=0.
}
\tag{3}
\]

For fixed \(\kappa\), equation (3) has at most two residues and hence at
most \(O_P(1)\) actual roots in the injective support.

Thus, away from an absolute critical-endpoint menu,

\[
\boxed{
(a,\tau(e))
\Longrightarrow
O_P(1)\text{ actual ordered chords }e.
}
\tag{4}
\]

The same statement holds after fixing the other endpoint.

---

## 3. The critical-endpoint lane is fifth-scale

If one of the twelve selected roots lies in the fixed set

\[
\{a:\kappa+3a^2=0\},
\]

there are only \(O_P(1)\) choices for that root.

Choose the remaining five roots on the three star edges crudely in at most

\[
O_P(n^5)
\]

ways.  Their exact star scores determine the remaining three companion
scores, and every fixed nonzero cubic score has only \(M^{o(1)}\) actual
ordered chord lifts.

Therefore

\[
\boxed{
N_{\rm hollow}(\text{some critical endpoint})
\le
M^{o(1)}n^5.
}
\tag{5}
\]

So the exceptional denominator lane in (2) may be removed globally.

---

## 4. Modular tangent-label collisions at the bank-first prime are also fifth-scale

The \(PGL_2\) adjacency is used on ordered triples of distinct projective
labels.  We must therefore pay a collision

\[
\tau(e)=\tau(f)
\pmod{p_0}
\tag{6}
\]

between two adjacent physical edges.

Fix the first ordered chord

\[
e=(x,y)\in A_{p_0}^2
\]

and one endpoint \(u\) of the second chord \(f=(u,v)\).

The projective equality (6) is

\[
U_e(u+v)-S_e(\kappa-3uv)=0,
\]

hence

\[
\boxed{
(U_e+3S_eu)v
=
\kappa S_e-U_eu.
}
\tag{7}
\]

Away from the simultaneous-zero case, (7) fixes \(v\bmod p_0\) uniquely,
and therefore fixes the actual \(v\in A_{p_0}\) by root injectivity.

The simultaneous-zero case gives

\[
\kappa+3u^2=0
\]

or the absolute tangent-degenerate first label; both have only
\(O_P(1)\) exceptional roots/first-edge types and contribute no more than
the same scale.

Consequently

\[
\boxed{
\#\{(e,f)\text{ adjacent actual chords}:
\tau(e)=\tau(f)\bmod p_0\}
\le
O_P(n^3).
}
\tag{8}
\]

Now choose the third star edge in at most \(n^2\) ways.
Its exact score completes the four score positions, and the three companion
edge scores have only divisor-many actual chord lifts.

Thus

\[
\boxed{
N_{\rm hollow}(\text{some modular tangent collision at }p_0)
\le
M^{o(1)}n^5.
}
\tag{9}
\]

So, after one global fifth-scale deletion, the three star tangent labels and
the three companion tangent labels are ordered distinct triples in

\[
\mathbf P^1(\mathbf F_{p_0}),
\]

and the exact \(PGL_2\) Ceva spectrum applies at the same bank-first prime.

No answer-selected measuring prime is introduced.

---

## 5. The weighted CDW endpoint matrix has norm \(n^{2+o(1)}\)

For a fixed integer six-root ordinary defect \(H\), define the endpoint
matrix

\[
\boxed{
\mathsf D_H(a,b)
=
\#\{
(x,y,u,v)\in A^4:
\begin{array}{l}
P(x)+P(v)+P(b)=P(y)+P(u)+P(a),\\
x+v+b-y-u-a=H
\end{array}
\}.
}
\tag{10}
\]

All private/nonzero masks may be inserted; they only delete terms.

The weighted CDW six-linear theorem gives, for every complex matrix
\(M=(M_{a,b})\),

\[
\left|
\sum_{a,b}
M_{a,b}\mathsf D_H(a,b)
\right|
\le
M^{o(1)}
n^2
\|M\|_{S_1}.
\tag{11}
\]

By duality between the trace norm \(S_1\) and operator norm,

\[
\boxed{
\|\mathsf D_H\|_{2\to2}
\le
M^{o(1)}n^2.
}
\tag{12}
\]

This is stronger than the rooted row-sum estimate
\(n^{5/2+o(1)}\).

Since

\[
R_0=n^{2+o(1)}
\]

on the strict private cubic tail,

\[
\boxed{
\left\|
{\mathsf D_H\over R_0}
\right\|_{2\to2}
\le
M^{o(1)}.
}
\tag{13}
\]

---

## 6. Physical star states map to endpoint states with bounded multiplicity

Fix one role \(j\in\{0,1,2\}\), the companion score offsets
\(\{0,r,s\}\), and one ordered distinct tangent-label triple

\[
\ell=(\tau_0,\tau_1,\tau_2).
\]

For a star state \(\sigma\), let

\[
b=y_j(\sigma)
\]

be the designated endpoint in role \(j\).

We claim

\[
\boxed{
(\ell,b)
\Longrightarrow
M^{o(1)}
\text{ physical star states }\sigma.
}
\tag{14}
\]

Indeed:

1. \((\tau_j,b)\) determines the role-\(j\) ordered chord by (4);
2. its exact integer score determines the common base \(h\);
3. the other two exact star scores are then
   \[
   h+r,\qquad h+s;
   \]
4. for each of those scores and its fixed projective tangent label, the
   fixed-score / fixed-tangent receiver leaves \(O_P(1)\) actual chord
   lifts.

The already-paid critical-root charts are excluded.

The same proof applies to a target star \(\sigma'\) from
\((\ell,a)\).

Therefore the analysis maps

\[
\mathcal U_j:
\ell^2(\{\text{star states}\})
\to
\ell^2(\{\text{label triples}\}\times A_{p_0}),
\]

\[
\sigma\mapsto(\ell(\sigma),y_j(\sigma))
\]

and the reverse synthesis maps have

\[
\boxed{
\|\mathcal U_j\|,\ \|\mathcal U_j^*\|
\le
M^{o(1)}.
}
\tag{15}
\]

This is a physical bounded-copy theorem, not an abstract score-character
synthesis.

---

## 7. Fixed defect \(H\): normalized star operator is subpower

Let

\[
\mathsf K_{j,H}
\]

be the role-\(j\) star kernel which

- requires the source and target star states to have the same tangent-label
  triple \(\ell\);
- weights their designated endpoints \((a,b)\) by
  \[
  \mathsf D_H(a,b)/R_0;
  \]
- keeps every other deterministic physical mask.

On the enlarged label-endpoint space this kernel is block diagonal in
\(\ell\), with every block equal to a compression of
\(\mathsf D_H/R_0\).

Equations (13) and (15) therefore give

\[
\boxed{
\|\mathsf K_{j,H}\|_{2\to2}
\le
M^{o(1)}.
}
\tag{16}
\]

This is the desired operator-scale upgrade.

Compare the preceding Schur bound

\[
\|\mathsf K_{j,H}\|
\le
M^{o(1)}n^{1/2+\varepsilon}.
\]

The entire \(n^{1/2}\) loss was the price of forgetting the bank-first
root-injective endpoint analysis map.

---

## 8. A menu of \(J\) defects

For

\[
\mathcal H\subset\mathbb Z,
\qquad
J=|\mathcal H|,
\]

put

\[
\mathsf K_{j,\mathcal H}
=
\sum_{H\in\mathcal H}\mathsf K_{j,H}.
\]

Then

\[
\boxed{
\|\mathsf K_{j,\mathcal H}\|
\le
M^{o(1)}J.
}
\tag{17}
\]

The other two scalar star factors are bounded by \(1\), so the same upper
applies to the full three-switch star kernel after the role-\(j\) scalar
factor is refined to the witness menu \(\mathcal H\).

---

## 9. Coupling to the centered \(PGL_2\) Ceva operator

At the same bank-first prime \(p_0\asymp n\), the normalized centered Ceva
operator on ordered distinct tangent-label triples satisfies

\[
\boxed{
\|\mathsf A_{\rm Ceva}^{\circ}\|
\le
p_0^{-1}
=
n^{-1+o(1)}.
}
\tag{18}
\]

Whenever the already-established physical score/switch placement puts the
star analysis (17) before this centered label contraction, their combined
norm is

\[
\boxed{
M^{o(1)}{J\over n}.
}
\tag{19}
\]

Therefore every fixed \(c>0\) gives a fixed-power saving on

\[
\boxed{
J\le n^{1-c}.
}
\tag{20}
\]

This is the root-scale defect-menu threshold.

A tangent-Ceva scalar-principal × label-centered obstruction that survives
(19) cannot concentrate its witness-weighted mass in any
\(n^{1-c}\)-sized six-root ordinary-defect menu on an exponent-relevant
role.

---

## 10. Exact status of the remaining cross term

After this upgrade, the small-menu branch of the scalar-principal ×
label-centered cross term is no longer an \(n^{1/2}\)-scale problem.

The remaining branch must be **near-root-scale broad** in a genuine
characteristic-zero six-root coordinate:

\[
\boxed{
|\operatorname{supp}H|
\ge
n^{1-o(1)}
}
\tag{21}
\]

in the effective witness-weighted sense.

This is precisely the scale at which the within-\(C_4\) rooted CDW face
labels and Hamiltonian curls also become broad.

So the current short-\(C_4\) residual has been narrowed to simultaneous
root-scale breadth in

1. centered \(PGL_2\) tangent labels;
2. cross-star CDW six-root defects;
3. within-\(C_4\) rooted face/CDW defects and their joint curls.

That is now the appropriate higher-order incidence target.

---

## 11. No split-prime assumption

Nothing in Sections 1--10 uses a square root of \(-3/\kappa\) in
\(\mathbf F_{p_0}\).

The critical-point Cayley coordinate remains useful on separate branches,
but the present operator bridge uses only the original projective tangent
label \([S:U]\).

Thus it is compatible with the actual bank-first prime attached by

\[
p_0\mid t_0.
\]

There is no need to prove that the bank-first divisor prime lies in a
particular quadratic splitting class.

This is what makes the same-prime physical injection possible without a new
prime-selection entropy cost.

**Main scalar eighth remains OPEN on the root-scale broad-defect /
higher-order coupling branch.**
