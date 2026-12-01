# A01 — rich triple fans carry an almost-injective triple of genuine first primes

Status: **PROVED cross-prime root-reuse theorem.**  This is a critical-height statement and is not contradicted by the finite CRT gluing obstruction.

Let
\[
T(U)=P(u_1)+P(u_2)
\]
for an ordered pair vertex \(U=(u_1,u_2)\), where \(P\) is the fixed integral cubic.

Work in the retained first-prime marked root-pair graph at critical height
\[
M=n^{2+o(1)}.
\]
Every marked edge
\[
(U,V)
\]
has at least one genuine first prime
\[
p(U,V)=n^{2-o(1)}=M^{1-o(1)}
\]
with
\[
p(U,V)\mid T(U)-T(V).
\tag{1}
\]
Choose one such prime for every retained edge.

A04 proves that there are
\[
n^{6-o(1)}
\]
ordered outer triples
\[
\mathbf U=(U_0,U_1,U_2)
\]
with common neighborhood
\[
\mathcal N(\mathbf U)
=
N(U_0)\cap N(U_1)\cap N(U_2)
\]
of size
\[
n^{2-o(1)}.
\tag{2}
\]

## 1. We may take the three outer pair scores distinct

For a fixed exact integer \(C\), the positive cubic two-sum theorem gives
\[
\#\{U\in A^2:T(U)=C\}
\ll_{P,\eta}M^\eta.
\tag{3}
\]
Hence the number of ordered outer pairs \((U_i,U_j)\) with
\[
T(U_i)=T(U_j)
\]
is
\[
O_{P,\eta}(M^\eta n^2).
\tag{4}
\]
After choosing the third outer pair arbitrarily, triples with at least one equal outer pair score contribute only
\[
O_{P,\eta}(M^\eta n^4)
=
n^{4+o(1)},
\]
negligible against the \(n^{6-o(1)}\) rich triples.

Thus we may fix a rich outer triple satisfying
\[
\boxed{
T(U_i)-T(U_j)\ne0
\quad(i\ne j).
}
\tag{5}
\]

## 2. Repeated prime colors occupy only \(n^{1+o(1)}\) common neighbors

For
\[
V\in\mathcal N(\mathbf U),
\]
write
\[
p_i(V)=p(U_i,V).
\]

Suppose
\[
p_i(V)=p_j(V)=p.
\]
Then from (1),
\[
p\mid T(U_i)-T(V),
\qquad
p\mid T(U_j)-T(V),
\]
so
\[
\boxed{
p\mid T(U_i)-T(U_j).
}
\tag{6}
\]

The nonzero integer on the right has size \(M^{O_P(1)}\).  Since every first prime is \(M^{1-o(1)}\), it has only \(O_P(1)\) possible first-range prime divisors.

Fix one such prime \(p\).  The condition
\[
T(V)\equiv T(U_i)\pmod p
\tag{7}
\]
has at most \(nM^{o(1)}\) actual ordered pair solutions \(V=(y,z)\): choose \(y\in A\); the residue \(P(z)\pmod p\) is fixed, and on the selected injective \(p\)-core there is at most one \(z\).  Before the core deletion the bounded cubic residue multiplicity and \(M/p=M^{o(1)}\) give the same exponent.

Therefore for one outer pair \((i,j)\),
\[
\#\{V:p_i(V)=p_j(V)\}
\le n^{1+o(1)}.
\tag{8}
\]
There are only three pairs, so
\[
\boxed{
\#\{V:\ p_0(V),p_1(V),p_2(V)
\text{ are not pairwise distinct}\}
\le n^{1+o(1)}.
}
\tag{9}
\]

This is negligible in the common neighborhood (2).

## 3. Fixed three distinct first primes have subpower physical fibre

Fix pairwise distinct first-range primes
\[
(p_0,p_1,p_2).
\]
If a common neighbor \(V\) receives exactly this prime triple, then
\[
T(V)\equiv T(U_i)\pmod{p_i},
\qquad i=0,1,2.
\tag{10}
\]

By CRT these three congruences determine one residue class for \(T(V)\) modulo
\[
Q=p_0p_1p_2.
\]
At the fixed-ratio first-prime scale,
\[
Q=M^{3-o(1)}.
\tag{11}
\]
The exact pair score \(T(V)=P(y)+P(z)\) has size
\[
|T(V)|\le C_P M^3.
\]
Hence the number of exact integer values compatible with (10) is
\[
O_P(1+M^3/Q)
=
M^{o(1)}.
\tag{12}
\]

For each such exact value, the positive-domain cubic two-sum theorem gives
\[
O_{P,\eta}(M^\eta)
\]
ordered physical pairs \(V=(y,z)\).

Therefore
\[
\boxed{
\#\{V:
(p_0(V),p_1(V),p_2(V))
=(p_0,p_1,p_2)
\}
\le M^{o(1)}.
}
\tag{13}
\]

## 4. Prime-triple support on every generic rich fan

Delete the \(n^{1+o(1)}\) repeated-color neighbors from (9).  The rich fan still contains
\[
n^{2-o(1)}
\]
common neighbors, all carrying three pairwise distinct genuine first primes.

By (13), every ordered prime triple has only subpower many physical lifts.  Hence
\[
\boxed{
\#\{
(p_0(V),p_1(V),p_2(V)):
V\in\mathcal N(\mathbf U)
\}
=
n^{2-o(1)}.
}
\tag{14}
\]

Thus one rich triple fan is almost injective in the **three actual first-prime colors alone**.

No resultant, defect, or auxiliary modulus is needed for (14).

## 5. Why the A08 CRT obstruction does not refute this

A08 proves that a finite shared-root graph with distinct edge primes can be glued by CRT if one allows the integer roots to grow with the product of all incident moduli.

The present theorem uses the missing quantitative input:

- every first prime is \(M^{1-o(1)}\);
- three distinct first primes already have product \(M^{3-o(1)}\);
- an exact cubic pair score has only \(M^3\)-scale height;
- the physical roots themselves are confined to \([1,M]\).

Thus three reused large colors reach the full Archimedean height of the cubic pair score and force the subpower fibre (13).

This is precisely the bounded-height regime absent from the abstract CRT construction.

## 6. Impact on the signed problem

The surviving A01 obstruction cannot be modeled as independently chosen prime rows on a rich physical fan.

For \(n^{6-o(1)}\) rich outer triples, one has \(n^{2-o(1)}\) common inner pairs whose attached prime colors form an almost-injective triple code.

This supplies a new cross-prime coordinate for the shared-weight problem:

\[
V\longmapsto(p_0(V),p_1(V),p_2(V)).
\]

Any phase alignment that persists across the rich fan must therefore coexist with almost maximal dispersion in three genuine prime denominators.

The next target is to combine this prime-triple code with the true root weights or with A04's resultant-difference code.  In particular, a fixed signed eigenmode cannot now be analyzed prime by prime independently: the same physical \(V\) participates simultaneously in three distinct large moduli.

## 7. Stronger fixed-\(k\) version

The same argument applies to every fixed \(k\ge3\).

A dense \(n^2\times n^2\) marked graph forces \(n^{2k-o(1)}\) rich ordered \(k\)-tuples of outer pair vertices with \(n^{2-o(1)}\) common neighbors.

After deleting outer tuples with equal exact pair score and neighbors where two assigned colors coincide, almost all common neighbors carry \(k\) pairwise distinct first primes.  Fixing the \(k\)-tuple of primes in particular fixes the first three, so the physical fibre is still \(M^{o(1)}\).

Thus every generic rich fixed-\(k\) fan also has
\[
n^{2-o(1)}
\]
distinct ordered prime-color \(k\)-tuples.
