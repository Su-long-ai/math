# Main integrator — scalar-attached deep-square escapes have only \(O(M/q^2+s)\) lift-index pairs per fixed base contact

**Status: PROVED local prime-square collision bound. The unrestricted scalar eighth remains OPEN.**

This continues `notes/integrator-deep-square-scalar-attachment-gate.md`.

Once two square primes are genuinely attached to the same exact scalar, the remaining non-equal-lift-index branch is not a two-dimensional mate-index problem. For one fixed physical \(s^2\)-contact it is a one-parameter family of quadratic congruences and has a fixed-power deficit.

## 1. Setup

Let
\[
P(X)=X^3+\kappa X,\qquad Q=q^2,\quad S=s^2,\qquad (q,s)=1,
\]
with \(q,s\) odd good primes, excluding the fixed finite set dividing \(6\kappa\) when \(\kappa\ne0\). Assume
\[
QS>2M.
\tag{1}
\]

Fix an actual base contact
\[
x\equiv y\pmod S.
\tag{2}
\]
Let two actual \(Q\)-lifts be
\[
x'=x+kQ,\qquad y'=y+\ell Q,
\tag{3}
\]
with all roots in the physical interval of length \(O(M)\). Hence the admissible lift indices lie in an interval of length
\[
L\ll 1+\frac{M}{Q},\qquad L<S
\tag{4}
\]
by (1). Put \(m=\ell-k\).

Assume the target exact scalar
\[
t=P(x)+P(y')-P(y)-P(x')
\tag{5}
\]
is square-attached:
\[
QS\mid t.
\tag{6}
\]

## 2. The exact quadratic congruence

As in the scalar-attachment gate, \(Q\mid t\), and modulo \(S\)
\[
\frac tQ\equiv m\,\mathcal D_\kappa(y+\ell Q,\ y+kQ)\pmod S,
\tag{7}
\]
where
\[
\mathcal D_\kappa(U,V)=U^2+UV+V^2+\kappa.
\]
From (6),
\[
S\mid m\,\mathcal D_\kappa(y+\ell Q,\ y+kQ).
\tag{8}
\]

Write \(z=y+kQ\). Then \(y+\ell Q=z+mQ\) and
\[
\boxed{
\mathcal D_\kappa(z+mQ,z)=3z^2+3mQz+m^2Q^2+\kappa.
}
\tag{9}
\]

Thus for fixed \(m\), the escape condition is one quadratic congruence in the single lift index \(k\).

## 3. Derivative-regular branch forces \(s\nmid m\)

Assume
\[
s\nmid P'(x')
\tag{10}
\]
(and equivalently modulo \(s\), \(s\nmid P'(z)\), since \(x'\equiv z\pmod S\)).

If \(m\ne0\) and \(s\mid m\), then (9) gives
\[
\mathcal D_\kappa(z+mQ,z)\equiv3z^2+\kappa=P'(z)\not\equiv0\pmod s.
\]
But (8) with \(s\mid m\) and \(S=s^2\) would then have only one factor of \(s\), contradiction. Therefore every nonzero escape on the derivative-regular branch satisfies
\[
\boxed{s\nmid m.}
\tag{11}
\]
Consequently (8) improves to
\[
\boxed{S\mid3z^2+3mQz+m^2Q^2+\kappa.}
\tag{12}
\]

## 4. Nonsingular \(m\)-classes give \(O(1)\) lift indices

Regard (12) as a quadratic in \(z\). Its discriminant is
\[
\Delta_m=(3mQ)^2-12(m^2Q^2+\kappa)=-3(m^2Q^2+4\kappa).
\tag{13}
\]

If \(s\nmid\Delta_m\), every root modulo \(s\) is simple, so Hensel gives at most two roots modulo \(S=s^2\). Because \(Q\) is a unit modulo \(S\), the map \(k\mapsto z=y+kQ\pmod S\) is injective on any lift-index interval of length \(<S\). Hence for this fixed \(m\) there are at most
\[
\boxed{2}
\tag{14}
\]
admissible \(k\)'s.

## 5. Only two residue classes of \(m\) can be singular

For good \(s\nmid3Q\), the condition \(s\mid\Delta_m\) is
\[
m^2Q^2\equiv-4\kappa\pmod s.
\tag{15}
\]
If \(\kappa=0\), this forces \(s\mid m\), already excluded by (11). If \(\kappa\ne0\), (15) has at most two residue classes \(m\pmod s\).

The physical \(m\)-range has length \(O(L)\), so the number of singular \(m\)'s is
\[
O\!\left(1+\frac Ls\right).
\tag{16}
\]
For one singular \(m\), a quadratic congruence modulo \(s^2\) has at most \(O(s)\) roots: there are at most two roots modulo \(s\), and each has at most \(s\) lifts. Hence the total singular contribution is
\[
O\!\left(s\left(1+\frac Ls\right)\right)=O(L+s).
\tag{17}
\]
The nonsingular \(m\)'s contribute \(O(L)\). Therefore
\[
\boxed{
\#\{(k,\ell):k\ne\ell,\ QS\mid t,\ \text{derivative-regular}\}
\ll_P1+\frac M{q^2}+s.
}
\tag{18}
\]

This is an interval bound before imposing membership in the physical set; the true physical count can only be smaller.

## 6. Critical-height size

On the deep band
\[
q,s\asymp n^{1/2+\beta},\qquad M\asymp n^2,
\]
equation (18) is
\[
\boxed{O_P\!\left(n^{1-2\beta}+n^{1/2+\beta}\right).}
\tag{19}
\]
The naive pair of lift-index menus has size \(\asymp(M/q^2)^2=n^{2-4\beta}\). Thus (19) gives a fixed-power deficit for every fixed \(\beta>0\). At \(\beta=1/6\), the two terms balance at \(n^{2/3}\).

## 7. What remains of the deep-square route

For one scalar-attached pair \(q,s\), the clean branch \(k=\ell\) immediately supplies the second square matching and hence the exact ordinary defect \(h=0\). The derivative-regular non-equal branch is now locally sparse by (18).

So the dominant unresolved issue is no longer generic mate-index intersection. It is **scalar attachment / coverage**:
\[
\boxed{
\text{force a power-dense original scalar subfamily with }q^2s^2\mid t
\text{ for a genuinely rich fixed pair }q,s.
}
\]

The derivative-critical base rows \(s\mid P'(x')\) form a separate fixed-degree exceptional bank and should be charged by the existing critical-root / prime-power ledgers.

No claim is made here that the common-depth-two root-cell inverse supplies the required scalar attachment; it does not.

**Main theorem remains open.**