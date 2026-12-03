# C07 checkpoint 09 — one physical port label is globally finite-to-one across all target boundaries

**Status: PROVED global one-port target-chord fibre.**  
Issue: #28. Branch: research/c07-external-theorems.

The current same-frequency obstruction repeatedly fixes one physical source port and
then loses a full boundary/root parameter before applying the joint
voltage/quotient-phase fibre theorem.

That loss is unnecessary.

For one fixed live source chord \(c=(x,y)\), prescribe one genuine B04
level-weighted voltage value \(Z\) and one genuine B09 quotient-phase value
\(T\). Let the target chord
\[
d=(a,v)
\]
range over **all** graph-boundary roots \(a\) and all physical companions
\(v\). On the cleaned nonzero-gap/nonzero-score/denominator-safe chart,
\[
\boxed{
\#\{(a,v):(\zeta(c,d),\theta(c,d))=(Z,T)\}
=O_P(1).
}
\tag{1}
\]

For the depressed cubic the explicit algebraic bound below is at most \(32\)
residue target chords before the usual \(M^{o(1)}\) physical lifting/provenance
factor.

The key point is uniformity in the prescribed label \((Z,T)\): there is **no
special voltage/phase value carrying a positive-dimensional target-boundary
fibre**.

---

## 1. Normalize the fixed source gap

Work over one active good first prime. Write
\[
P_\kappa(u)=u^3+\kappa u.
\]

Fix a live source chord
\[
c=(x,y),
\qquad
j=x-y\ne0,
\]
with nonzero source score
\[
G=P_\kappa(x)-P_\kappa(y)\ne0.
\]

Scale every root by \(j\). Put
\[
X=x/j,\qquad
K=\kappa/j^2.
\]
Then the normalized source is
\[
(X,X-1)
\]
and its normalized score is
\[
\boxed{
g_0
=
K+3X^2-3X+1
=
G/j^3
\ne0.
}
\tag{2}
\]

For the target chord put
\[
q=(a-v)/j,
\qquad
A=a/j.
\]
Scale the prescribed voltage by
\[
z=Z/j^3.
\]
The quotient phase \(T\) is dimensionless.

Thus it suffices to work with source gap \(1\).

---

## 2. Voltage equation is quadratic in the moving boundary

In normalized variables,
\[
v=A-q.
\]

The genuine port voltage is
\[
\zeta
=
q\,
\frac{
g_0-\bigl(P_K(A)-P_K(A-q)\bigr)
}{
1-q
}.
\]

Fixing \(\zeta=z\) gives the polynomial equation
\[
\boxed{
V(A,q)
=
q\Bigl[
g_0-q\bigl(q^2-3Aq+3A^2+K\bigr)
\Bigr]
-z(1-q)
=0.
}
\tag{3}
\]

For fixed \(q\ne0\),
\[
\deg_A V=2.
\]
The singular value
\[
q=1
\]
is exactly the forbidden source-gap/target-gap denominator \(j-qj=0\) and is
not part of the live voltage chart.

---

## 3. Exact quotient-phase equation

Let
\[
Q_K(u,w)=u^2+uw+w^2+K.
\]

On the same normalized source, the actual physical quotient phase is
\[
\theta(A,q)
=
\frac{
\bigl(P_K(A)-P_K(X)\bigr)
\bigl(
Q_K(A,A-q)-g_0q
\bigr)
}{
g_0
\Bigl(
(A-X)Q_K(A-q,X-1)
-(A-q-X+1)Q_K(A,X)
\Bigr)
}.
\tag{4}
\]

Fixing \(\theta=T\) and clearing the live nonzero denominator gives
\[
\boxed{
\Phi_T(A,q)=0,
}
\tag{5}
\]
where \(\Phi_T\) has
\[
\deg_A\Phi_T=5.
\]

No zero denominator is reintroduced: the present theorem is only for the
already-cleaned live quotient-phase chart.

---

## 4. Eliminate the target boundary

Take the resultant in the boundary coordinate:
\[
R(q)
=
\operatorname{Res}_A(V(A,q),\Phi_T(A,q)).
\]

Exact symbolic elimination over
\[
\mathbf Z[X,K,z,T]
\]
gives
\[
\boxed{
R(q)=9(q-1)^2H(q),
}
\tag{6}
\]
where
\[
\boxed{
\deg_q H=16
}
\tag{7}
\]
and, crucially,
\[
\boxed{
[q^{16}]H(q)
=
-\bigl(K+3X^2-3X+1\bigr)^2
=
-g_0^2.
}
\tag{8}
\]

The coefficient (8) is independent of the prescribed voltage \(z\) and
quotient phase \(T\).

By the live source-score condition (2),
\[
g_0\ne0.
\]
Therefore
\[
\boxed{
H(q)\not\equiv0
\quad\text{for every prescribed live }(z,T).
}
\tag{9}
\]

This is the important global statement: the voltage and quotient-phase
equations never acquire a common algebraic component in the
\((A,q)\)-plane on a live source port.

The only universal resultant factor is \((q-1)^2\), exactly the already
excluded voltage denominator.

---

## 5. Absolute fibre bound

For a live solution,
\[
q\ne1.
\]
By (6)--(9), \(q\) must be one of at most \(16\) roots of \(H\).

For each such \(q\), the voltage equation (3) is quadratic in \(A\), hence
has at most two boundary values.

Therefore
\[
\boxed{
\#\{(A,q):V=0,\ \Phi_T=0,\ q\ne1\}
\le32.
}
\tag{10}
\]

Since
\[
v=A-q,
\]
the target chord is then fixed. Undoing the scale by \(j\) preserves this
absolute residue bound.

On the standard first-prime physical root core, restoring integer lifts,
fixed exact-\(t\) record provenance, orientation and finite A02/B03
decorations costs only
\[
M^{o(1)}.
\]

Hence the physical all-boundary fibre is
\[
\boxed{M^{o(1)}.}
\tag{11}
\]

---

## 6. Why this is stronger than the fixed-boundary fibre

Earlier port theorems fix the source chord and a graph boundary root \(a\),
then show prescribed \((\zeta,\theta)\) leaves \(O_P(1)\) target companions.

Equation (10) says that the boundary itself may be forgotten:
\[
\boxed{
\text{fixed source + physical }(\zeta,\theta)
\Longrightarrow
O_P(1)
\text{ target chords across all boundaries}.
}
\tag{12}
\]

Thus a boundary-root direct sum is not intrinsically necessary at the
single-port joint-label stage.

This is exactly the kind of input needed for the current second-frequency
moment problem, where summing boundary buckets separately loses a factor
before the same physical \((\xi,\chi)\) average is used.

---

## 7. Scope and excluded lanes

The proof assumes the same live conditions as the current signed carrier:

- source gap \(j\ne0\);
- source score \(G\ne0\);
- target gap nonzero;
- \(j-(a-v)\ne0\) for the voltage chart;
- nonzero B09 quotient denominator;
- already-separated zero/constant-phase and repeated-root lanes.

The theorem does not claim anything new about those already-paid
degeneracies.

In particular, (8) shows that **no additional exceptional label value**
\((Z,T)\) occurs inside the live chart.

---

## 8. Consequence for the same-frequency successor

For a fixed physical source transition, define the target-label map
\[
d\longmapsto
(\zeta(c,d),\theta(c,d)).
\]

Equation (12) shows this map has uniformly bounded multiplicity even after
the target graph boundary is erased.

Therefore in a one-port \(S_4\) expansion, once the source-center transition
is fixed, prescribing the additive/multiplicative spectral difference can
close a target transition without first storing its boundary as an
independent Hilbert coordinate.

This does **not by itself** prove the second frequency moment: two source
centers still vary and can coherently reuse the same labels.

It does remove one full potential boundary-replication mechanism. The
remaining same-frequency problem is now genuinely a **cross-source /
cross-center overlap** problem, not a target-boundary fibre problem.

---

## 9. Successor

Use (12) inside the second \((\xi,\chi)\)-moment of the one-port \(S_4\)
trace.

The next falsifiable statement is:

> for two fixed source-center pairs, the common-boundary two-companion
> relation with a prescribed difference of physical port labels has
> subpower two-sided degree after the target boundaries are allowed to move.

If true, a pair-state Schur/HBL estimate should supply the genuine
same-frequency saving missing from C08 checkpoint 21.

If false, the resulting growing family is the exact cross-center coherence
obstruction left after all local fibres are closed.

No global STATUS.md or HANDOFF.md edit is made.
