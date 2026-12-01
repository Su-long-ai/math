# A07 — fixed-level curved center-norm fibres

**Status: PROVED.**  This imports the repository's curved-gap chord energy
into the generic nonzero fixed-level problem.

Work in the depressed coordinate
\[
f(u)=u^3+\kappa u
\]
on the eventual one-sign physical tail, and fix one nonzero level
\[
t=f(x)-f(y)+f(c)-f(d)\ne0.
\]

Put the two actual chord gaps and centers
\[
j=x-y,\qquad S=x+y,
\]
\[
k=c-d,\qquad T=c+d.
\]
All four roots are in the actual sparse input.

Define the curved center norm
\[
\boxed{
N=jS^2+kT^2.
}
\tag{1}
\]

Also write the A07 ordinary and gap-product coordinates
\[
h=j+k,\qquad A=jk.
\tag{2}
\]

## 1. The exact fixed-level identity

For one chord,
\[
4(f(x)-f(y))
=
j(j^2+3S^2+4\kappa).
\]
Adding the two chords gives
\[
4t
=
j^3+k^3+3N+4\kappa(j+k).
\]
Since
\[
j^3+k^3=h^3-3Ah,
\]
we obtain
\[
\boxed{
3N=4t-h^3+3Ah-4\kappa h.
}
\tag{3}
\]

Thus \(N\) is the natural curved lift of the exact \((t,h,A)\) code.

## 2. Every nonzero \((t,N)\)-fibre is divisor-sized

Reverse the second chord:
\[
e=(x,y),\qquad e'=(d,c).
\]
For the curved-gap chord labels of
\`notes/cubic-gap-curved-chord-energy.md\`,
\[
V(e)=f(x)-f(y),\qquad L(e)=jS^2,
\]
\[
V(e')=f(d)-f(c),\qquad L(e')=-kT^2.
\]

Therefore
\[
V(e)-V(e')=t,
\qquad
L(e)-L(e')=N.
\]

Section 1 of the curved-gap theorem proves that fixing an exact score
difference and a **nonzero** exact curved-label difference has only
divisor-many actual chord-pair lifts.  Hence, uniformly for every
\(N\ne0\),
\[
\boxed{
m_{t,N}\ll_{P,\eta}M^\eta.
}
\tag{4}
\]

This remains true after arbitrary marking or restriction of the fixed-level
family.

## 3. The zero-norm sector is target-sized

The curved-gap theorem does not claim a divisor fibre when \(N=0\), because
the resulting binary norm may be homogeneous.  At a fixed nonzero scalar
level this whole exceptional sector is nevertheless already target-sized.

If \(N=0\), (3) gives
\[
4t=h(h^2-3A+4\kappa).
\tag{5}
\]
Since \(t\ne0\), necessarily \(h\ne0\), and
\[
h\mid 4t.
\]
Thus \(h\) has only \(M^{o(1)}\) possible integer values.  For each such
\(h\),
\[
A=\frac{h^2+4\kappa-4t/h}{3}
\]
is fixed.  The two chord gaps \(j,k\) are then the roots of
\[
X^2-hX+A=0,
\]
so there are only \(O(1)\) ordered gap pairs.

Fix one such \((j,k)\).  The homogeneous norm equation is
\[
jS^2+kT^2=0.
\]
Choose one actual first chord of gap \(j\) in at most \(n\) ways.  Its center
\(S\) is then fixed, and the equation leaves at most two integer values of
\(T\); the second chord is determined by \((k,T)\).  Hence
\[
\boxed{
m_{t,N=0}\ll_{P,\eta}M^\eta n.
}
\tag{6}
\]

The possible homogeneous norm lines are exactly why one must not strengthen
(6) to a divisor-size statement without extra hypotheses.

## 4. Consequence for a bad fixed level

Let a marked nonzero level contain
\[
m\ge n^{1+\delta}
\]
four-distinct records.

Delete the \(N=0\) sector, whose size is \(M^\eta n=o(m)\) after allocating
epsilon sufficiently small relative to \(\delta\).  By (4), every remaining
exact nonzero \(N\) carries only \(M^\eta\) records.  Therefore
\[
\boxed{
\#\{N\ne0:m_{t,N}>0\}
\gg M^{-\eta}m.
}
\tag{7}
\]

Moreover
\[
\boxed{
\sum_{N\ne0}m_{t,N}^2
\ll M^\eta m.
}
\tag{8}
\]

So a genuine bad fixed level is almost injective in the actual curved
center norm.

## 5. Compatibility with the existing A07 codes

Equation (3) links this physical chord coordinate directly to the rooted
product code:
\[
N=\frac{4t-h^3+3Ah-4\kappa h}{3}.
\]
Thus the live all-integer obstruction may be viewed as a large set of
distinct nonzero values of this polynomial projection of \((h,A)\).

There is also the weighted-variance identity
\[
hN-q^2
=
A(S-T)^2.
\]
Using
\[
B=(x-d)(c-y)=\frac{h^2-(S-T)^2}{4},
\qquad R=AB,
\]
this becomes
\[
\boxed{
hN-q^2=Ah^2-4R.
}
\tag{9}
\]
Eliminating \(N,A\) between (3) and (9) recovers the known fixed-level
quartic resultant identity, so no false extra algebraic equation is being
introduced.

The value of \(N\) is therefore not another independent dimension; it is a
physically meaningful curved projection in which the fixed-level fibre is
already nearly simple.

## 6. Next use

The cycle fallback should now be refined, when useful, by this exact
nonzero curved-norm color.  A purely rainbow \(h,A,B\) argument is false by
the explicit A07 \(C_4\) witness, but repeated nonzero \(N\) is
divisor-thin **globally on the fixed level**, not merely at one root.

Any future voltage/cycle extraction may therefore make \(N\) a proper
global edge color at only subpower cost, and an exact alternating \(N\)
balance can be imposed by a finite voltage lift if the resulting exponent
ledger is favorable.
