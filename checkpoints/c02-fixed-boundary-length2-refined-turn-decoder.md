# C02 checkpoint — fixed-boundary length-two arm has subpower exact refined-turn fibre

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED shortest-theta decoder. Scalar eighth remains OPEN.

C01's five-thirds dichotomy shows that every scalar survivor already contains a
root-private common-boundary
\[
\theta_{2,L},\qquad L=n^{\chi+o(1)},\quad 0<\chi<1/12,
\]
on one exact \((p,t)\) selector cell.

The existing B03/C06 fixed-boundary decoder starts at path length \(k\ge3\):
for \(k=2\), one turn code by itself leaves the middle graph root apparently
free.

With **both graph boundary roots fixed**, the exact cubic level equations
remove that free root.  In fact one exact refined B03 turn code
\[
(D,Q)=\bigl(P(d_1)-P(c_2),\,P[d_1,c_2]\bigr)
\]
determines a clean length-two physical arm up to \(M^{o(1)}\) lifts.

This is exactly the decoder needed on C01's shortest \(C_4\)-theta.

---

## 1. Setup

Let
\[
P(X)=aX^3+bX^2+cX+d_0,\qquad a\ne0,
\]
and work on the retained monotone physical tail where \(P\) is injective.

Consider a clean physical path of length two
\[
e_1=(X_0,X_1,c_1,d_1),\qquad
e_2=(X_1,X_2,c_2,d_2),
\]
with prescribed signed exact levels
\[
P(X_0)-P(X_1)-P(c_1)+P(d_1)=t_1,
\]
\[
P(X_1)-P(X_2)-P(c_2)+P(d_2)=t_2,
\]
where on the hard theta \(t_i\in\{\pm t\}\) are fixed by the traversal
orientation and \(t\ne0\).

Fix:

- the two common graph boundary roots \(X_0,X_2\);
- the signed levels \(t_1,t_2\);
- the exact refined internal turn code
  \[
  D=P(d_1)-P(c_2),\qquad
  Q=P[d_1,c_2];
  \]
- the live B03 turn chart \(DQ(d_1-c_2)\ne0\).

We prove
\[
\boxed{
\#\{(X_1,c_1,d_1,c_2,d_2)\text{ physical clean lifts}\}
\le M^{o(1)}.
}
\]

---

## 2. The exact refined turn leaves at most two inner companion pairs

Because
\[
D=(d_1-c_2)Q,
\]
the exact gap
\[
h=d_1-c_2=\frac DQ
\]
is fixed.

Write \(d_1=c_2+h\).  The divided difference
\[
P[c_2+h,c_2]
\]
is a genuine quadratic polynomial in \(c_2\), with leading coefficient
\(3a\ne0\).

Therefore the equation
\[
P[c_2+h,c_2]=Q
\]
has at most two solutions over the integers (and at most two on the
physical set).

Thus
\[
\boxed{
(D,Q)\Longrightarrow
\#\{(d_1,c_2)\}\le2.
}
\tag{1}
\]

Fix one of these two branches for the remainder.

---

## 3. The two edge equations fix one nonzero outer cubic difference

Define the constants
\[
K_1=P(X_0)+P(d_1)-t_1,
\]
\[
K_2=t_2+P(X_2)+P(c_2).
\]

The first edge equation is exactly
\[
P(X_1)+P(c_1)=K_1,
\tag{2}
\]
while the second is
\[
P(X_1)+P(d_2)=K_2.
\tag{3}
\]

Subtracting,
\[
\boxed{
P(c_1)-P(d_2)=K_1-K_2=:L.
}
\tag{4}
\]

The right side is completely fixed by the common boundary, the signed exact
levels and the refined turn branch.

### The zero case cannot occur on a clean arm

If \(L=0\), then
\[
P(c_1)=P(d_2).
\]
Injectivity of \(P\) on the retained physical tail gives
\[
c_1=d_2,
\]
contradicting cleanliness/root-privacy of the theta arm.

Hence every physical clean completion has
\[
\boxed{L\ne0.}
\tag{5}
\]

---

## 4. Binary cubic-difference sparsity determines the outer companions

For one fixed nonzero integer \(L\) of polynomial height, the standard
binary cubic-difference divisor theorem gives
\[
\#\{(u,v)\in A^2:P(u)-P(v)=L\}
\le M^{o(1)}.
\tag{6}
\]

Apply this to (4):
\[
\boxed{
\#\{(c_1,d_2)\}\le M^{o(1)}.
}
\tag{7}
\]

For each such pair, equation (2) fixes
\[
P(X_1)=K_1-P(c_1).
\]
On the retained monotone tail this determines \(X_1\) uniquely.

Thus, after multiplying by the two turn branches in (1),
\[
\boxed{
\#\{\text{full clean length-two physical arms}\}
\le M^{o(1)}.
}
\tag{8}
\]

No internal graph anchor is required.

---

## 5. Residue version

Modulo the first prime, the refined turn still leaves at most two
\((d_1,c_2)\) residue branches.

The exact nonzero outer difference (4), rather than its residue class
alone, is what gives the \(M^{o(1)}\) physical completion.  Thus this is
naturally an **exact-code** decoder, not a claim that one modular
\((D,Q)\)-cell has constant residue fibre.

This matches the hard-level theta, whose conflict palette may retain exact
B03 turn/lift colours at subpower rooted cost.

---

## 6. Consequence for the five-thirds \(C_4\)-theta

On C01's surviving branch
\[
A_t\ge n^{5/3-o(1)},
\]
there is a root-private common-boundary
\[
\theta_{2,L},\qquad L=n^{\chi+o(1)}.
\]

All arms share the same \(X_0,X_2\) and the same signed exact-level pattern.

Equation (8) shows:

> one exact refined turn label \((D,Q)\) can occur on at most
> \(M^{o(1)}\) physical arms.

Therefore the \(L\) theta arms realize at least
\[
\boxed{
n^{\chi-o(1)}
}
\tag{9}
\]
distinct exact refined turn codes.

So the shortest theta is already arithmetic-code rich; no length-three
decoder or extra internal anchor is needed merely to obtain near-injective
path labels.

---

## 7. Interface with B04 return invariants

Every exact B04 two-edge composed correspondence, and every fixed Laurent
coefficient of that composition, is a bounded-degree rational function of
the five physical arm variables.

By (8), after fixing the common boundary, each exact refined turn code has
only \(M^{o(1)}\) physical realizations.

Hence any proposed exact two-edge path invariant \(J\) may now be studied as
an algebraic function on the one-turn code family itself.

The next local theorem is sharply reduced to:

\[
\boxed{
\text{prove a genuine non-coboundary two-edge B04 invariant is
nonconstant on every live refined-turn component,}
}
\]
or classify its constant components into already-paid lanes.

The decoder/provenance part is closed.

---

## 8. Scope

This checkpoint does **not** claim that voltage or a return germ is
injective in \((D,Q)\).

It proves only the missing shortest-path decoder:
\[
(X_0,X_2,t_1,t_2,D,Q)
\Longrightarrow M^{o(1)}\text{ clean physical arms}.
\]

That is enough to make C01's length-two theta a near-injective arithmetic
carrier for the next return-invariant step.

No global STATUS.md or HANDOFF.md edit is made.
