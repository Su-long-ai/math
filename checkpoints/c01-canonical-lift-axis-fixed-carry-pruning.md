# C01 checkpoint — canonical lift-axis sectors are too small for the maximal superlinear fixed-carry cell

**Status: PROVED fixed-carry boundary-sector bounds. Scalar eighth remains OPEN.**

Work in one cleaned genuine first-prime cell
\[
p\mid t,\qquad t\ne0,
\]
and write
\[
T=t/p.
\]
For one four-root transition put
\[
j=x-y,\qquad j'=z-w,
\]
\[
q=P[x,y],\qquad q'=P[z,w].
\]
Let \(a\in\{1,\ldots,p-1\}\) be the deterministic canonical slope
\[
j\equiv a j'\pmod p
\]
and define the canonical exact lifts
\[
U=\frac{j-a j'}p,\qquad
V=\frac{q'-a q}p.
\]
Then
\[
\boxed{T=Uq-j'V.}
\tag{1}
\]

The maximal-band superlinear single-carry cell contains
\(n^{1+\theta-o(1)}\) records for a fixed positive \(\theta\).
This note proves that none of the coordinate-axis or split-line sectors can
carry such a family.

## 1. The entire \(U=0\) sector has only \(n^{1+o(1)}\) records

Assume
\[
U=0.
\]
Since \(T\ne0\), equation (1) gives
\[
V\ne0,\qquad
\boxed{j'=-T/V.}
\tag{2}
\]
In particular every attained nonzero gap \(j'\) divides \(T\) as an integer.
The polynomial height of \(T\) is \(M^{O_P(1)}\), so the number of possible
integer gaps is
\[
\boxed{M^{o(1)}.}
\tag{3}
\]

Fix one such \(j'\).  There are at most \(n\) physical second chords
\[
(z,w)\in A^2,\qquad z-w=j',
\]
because \(w\) determines \(z\).

For a fixed second chord, the exact carry equation prescribes the exact first
chord score:
\[
P(x)-P(y)
=
t+P(z)-P(w).
\tag{4}
\]
The right side cannot be zero on the cleaned nonzero-chord branch: otherwise
injectivity of \(P\) on the retained physical tail would force \(x=y\).
The standard binary cubic-difference fibre theorem therefore gives only
\[
M^{o(1)}
\]
physical first chords.

Summing over (3),
\[
\boxed{
\#\{\text{fixed-}(p,t)\text{ records with }U=0\}
\le n\,M^{o(1)}
=
n^{1+o(1)}.
}
\tag{5}
\]

This is sharp at the exponent level: the A08.20 high-direction control has a
linear family with \(U=0\), so no sublinear theorem should be expected.

## 2. The entire \(V=0\) sector is divisor-thin

Assume now
\[
V=0.
\]
Then \(U\ne0\) and (1) becomes
\[
T=Uq.
\]
Hence
\[
\boxed{U\mid T,\qquad q=T/U.}
\tag{6}
\]
There are only \(M^{o(1)}\) possible \(U\)'s.

For fixed \(q\), the first chord divided-difference equation is divisor-thin.
Write
\[
S=x+y.
\]
For
\[
P(X)=AX^3+BX^2+CX+D,\qquad A\ne0,
\]
\[
q=\frac A4(3S^2+j^2)+BS+C.
\]
Equivalently,
\[
\boxed{
(3AS+2B)^2+3A^2j^2
=
12A(q-C)+4B^2.
}
\tag{7}
\]
The right side has polynomial height.  The classical representation bound
for the positive norm \(X^2+3Y^2=N\) gives
\[
\boxed{
\#\{(x,y)\in A^2:P[x,y]=q\}
\le M^{o(1)}.
}
\tag{8}
\]

Fix one such first chord, hence fix \(j\).  Since \(V=0\),
\[
q'=a q,
\]
while the first lift gives
\[
a j'=j-pU.
\tag{9}
\]
The integer on the right of (9) is nonzero: if it vanished, then
\(j'=0\), excluded on the cleaned chord chart.  Thus the positive integer
representative \(a\) must divide \(j-pU\).  There are only
\[
M^{o(1)}
\]
possible \(a\)'s.  Each one fixes both
\[
j'=(j-pU)/a,\qquad q'=a q.
\]
A fixed gap/divided-difference pair has at most two ordered physical chord
lifts, because the divided difference is a genuine quadratic in the chord
sum.

Combining all divisor factors,
\[
\boxed{
\#\{\text{fixed-}(p,t)\text{ records with }V=0\}
\le M^{o(1)}.
}
\tag{10}
\]

Thus the second-lift zero axis is much thinner than the first-lift zero axis.

## 3. The literal split directions \(a=\pm1\) are only linear

For \(a=1\),
\[
j-j'=pU.
\]
Since \(|j|,|j'|\ll M\),
\[
|U|\ll M/p=n^{o(1)}
\]
on the critical first-prime scale.  For each fixed \(U\), B01's exact-line
fixed-level theorem with primitive direction \((1,1)\) gives
\[
O(M^{o(1)}n)
\]
records.  Therefore
\[
\boxed{
\#\{a=1,\ t\text{ fixed}\}
\le n^{1+o(1)}.
}
\tag{11}
\]

The reflection direction is treated with the primitive representative
\((1,-1)\):
\[
j+j'=pU_-,
\]
again with only \(n^{o(1)}\) possible exact lifts and
\[
\boxed{
\#\{a\equiv-1\pmod p,\ t\text{ fixed}\}
\le n^{1+o(1)}.
}
\tag{12}
\]

After the already-proved restriction to
\[
p\equiv11\pmod{12},
\]
there are no nontrivial cubic-root split slopes; \(a^3\equiv1\pmod p\)
forces \(a=1\).

## 4. Consequence for the maximal superlinear cell

C01's maximal-band reduction forces one fixed \((p,t)\) cell containing
\[
n^{1+\theta-o(1)}
\]
records, equivalently superlinearly many active tiny rows, for a fixed
\(\theta>0\).

Equations (5), (10), (11), and (12) show that after deleting only
\(n^{1+o(1)}\) records we may impose simultaneously
\[
\boxed{
a\not\equiv\pm1\pmod p,\qquad
U\ne0,\qquad
V\ne0.
}
\tag{13}
\]

Hence essentially the entire superlinear cell lies in the generic sector of
C04 checkpoint 07, where a fixed canonical single full label
\[
\ell=(a,U,V)
\]
at fixed \((p,t)\) has global physical fibre
\[
\boxed{M^{o(1)}}
\tag{14}
\]
across all anchors.

Therefore a superlinear fixed-carry family of size
\[
R=n^{1+\theta-o(1)}
\]
occupies
\[
\boxed{
n^{1+\theta-o(1)}
}
\tag{15}
\]
distinct canonical full labels.

Using B01's exact-line theorem, one fixed first-line pair \((a,U)\) supports
at most \(n^{1+o(1)}\) fixed-carry records, so the same family occupies at
least
\[
\boxed{
n^{\theta-o(1)}
}
\tag{16}
\]
distinct first-line labels \((a,U)\).

Since the cofactor phase
\[
\lambda=a-a^{-1}
\]
is at most two-to-one in \(a\), (16) implies the forced dichotomy
\[
\boxed{
\max\bigl(
\#\{\lambda\},
\#\{U\}
\bigr)
\ge
n^{\theta/2-o(1)}.
}
\tag{17}
\]

This is now a **generic** phase/first-lift spread statement: neither lift
axis nor a split-slope lane can carry the superlinear maximal-band
obstruction.

## 5. Impact and successor

The fixed-carry superlinear branch is reduced to records satisfying
\[
a\not\equiv\pm1,\qquad U V\ne0,
\]
with global divisor-thin full-label fibres and power spread in phase or
first lift.

Thus the next C01 theorem no longer needs to protect the A08.20 \(U=0\)
lane inside the superlinear cell; that lane is globally only linear at one
exact carry.

**NEXT.**
Work on the A05 fully-rainbow same-\((p,t)\) cycle packing after adding the
canonical full label as a legitimate B03 color.  On the surviving generic
edges every full label has global multiplicity \(M^{o(1)}\), so the packed
edge family is globally full-label-rich.  Retain either the phase
\(a-a^{-1}\) or the nonzero integer first lift \(U\) before taking the
cycle/trace absolute value.

No scalar-eighth closure is claimed.
