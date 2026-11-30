# Explicit cubic reciprocity for a realized signed triple, and its true conductor cost

**An exact local reciprocity relation and a target-scale cut for a
small supplied support.** Neither is an unrestricted upper on cubic
eighth collisions. In the actual marked square the conductor outside
the native primes and any supplied other-block support is forced to
be large, so the composite relation normally cannot be evaluated
using only the original marked primes.

## 1. The class and its tame evaluations

Use pure cubes and a true signed triple of nonzero level
\(L=x^3+y^3+z^3\). For the fixed coordinates below assume
\((x,y)\ne(0,0)\); true distinct nonzero absolute roots meet this.
Set \(K=\mathbb Q(\zeta)\), \(\zeta^2+\zeta+1=0\), and
\[
  P=x+y,\quad F=x+\zeta y,\quad G=x+\zeta^2y,\quad r=F/G.
\]
[Colliot-Thélène–Wittenberg](https://arxiv.org/abs/0911.3539)
Propositions 2.1 and 3.1 and Lemma 4.7 identify the restricted
rational Brauer generator as \((r,L)_\zeta\). For noncube \(L\)
the group on the rational affine surface modulo constants is
cyclic of order three; the displayed symbol is already trivial
if \(L\) is a rational cube. Let \(h_w(u,v)\in\mathbb F_3\) be
the cubic Hilbert exponent over \(K_w\) in the convention that
for \(w\nmid3\) with residue field \(\kappa_w\), writing
\(u=\varpi^a u_0,v=\varpi^b v_0\), its value as a root of unity is
\[
 \zeta^{\,h_w(u,v)}
     =\bigl(\overline{u_0}^{\,b}\overline{v_0}^{\,-a}\bigr)^{
                                   (|\kappa_w|-1)/3}.
\]
The usually present sign is a cube and can be omitted.
A simultaneous inversion is an equivalent convention.

For a rational prime \(p\ne3\) with \(p\mid L\), first divide all
three actual integer coordinates by their largest common
\(p\)-power; the ratio \(r\) is unchanged and \(L\) changes by
a cube. The new triple is primitive in the \(p\)-adic sense.
If its new \(L\) remains divisible by \(p\), the following
unit charts give every value:
\[
 r_*=\begin{cases}
       F/G, &F,G\hbox{ are units};\\
       1/(P G^2),&F\hbox{ is not a unit};\\
       P F^2,&G\hbox{ is not a unit}.
      \end{cases}
 \qquad
 \zeta^{h_w(r,L)}
       =\overline{r_*}^{\,v_p(L)(|\kappa_w|-1)/3}.
\tag{1}
\]
In either nonunit chart \(z=0\) in the residue field, \(x,y\)
are units and the other two forms are units. Indeed
\(PFG=L-z^3\), and the three forms in \(x,y\) are pairwise not
both zero at a nonzero pair in characteristic different from
three. More importantly \(L-z^3\) is minus the norm of
\(z-\sqrt[3]{L}\) from the cyclic Kummer extension; thus its
first-slot Hilbert symbol with \(L\) vanishes. This justifies
the two unit replacements even at arbitrarily high original
valuations. The two replacement degrees in the projective
coordinates are \(-3,3\), so rescaling does not change the
cubic character. The evaluation is in fact a function of the
primitive projective residue on \(x^3+y^3+z^3=0\bmod p\).

If \(p\nmid L\) (or after removing common content the new \(L\)
is a unit), both symbols are units unless a linear form is
nonunit. In that case \(L\equiv z^3\not=0\pmod w\), and
Hensel makes \(L\) a local cube. This also covers both \(x,y\)
nonunits. Consequently the only possibly nonzero tame
evaluations are at \(p\ne3\) with \(v_p(L)\not\equiv0\bmod3\).
This is support of possible nonzero values, not a statement
that any selected prime actually gives nonzero evaluation.
In fact Proposition 4.6 gives surjectivity of the local value
at any place of depth one or two; the same tame character
on primitive projective residues gives the higher-depth
version when \(v_p(L)\not\equiv0\bmod3\). Such residues lift
because the affine cubic has a nonzero partial derivative
at every nonzero residue point.

At a rational split \(p\), the two Eisenstein exponents
are equal, since this class descends to \(\mathbb Q\).
Equivalently changing \(\zeta\) to its conjugate inverts
both numerator/denominator and the reference root of unity.
At an inert \(p\) use the character in \(\mathbb F_{p^2}\).
Thus at true integral points the exact composite relation is
\[
 h_{\pi}(r,L)
   +\sum_{\substack{p\equiv2\bmod3\\v_p(L)\not\equiv0\bmod3}}
         h_w(r,L)
   +2\sum_{\substack{p\equiv1\bmod3\\v_p(L)\not\equiv0\bmod3}}
         h_w(r,L)=0\quad\bmod3 ,
\tag{2}
\]
where \(\pi=1-\zeta\) is the unique place over \(3\), and in
the last sum either place at each rational split prime is used.
The exponents are normalized over \(K\), not all over
\(\mathbb Q_p\); using rational invariants instead absorbs
the local-degree factors.

## 2. An explicit wild table and the Cassels check

One may compute the remaining \(3\)-adic term without an
unbounded \(3\)-adic test. In the ordered local Kummer basis
\[
                 (\pi,\zeta,2,u),\qquad u=1-3\zeta ,
\]
the alternating matrix of \(h_\pi\) is
\[
 {\mathsf H}=\begin{pmatrix}
 0&0&1&0\\
 0&0&2&2\\
 2&1&0&0\\
 0&1&0&0
 \end{pmatrix}\quad\bmod3 .
\]
Indeed all global basis elements are units outside \(2,3,13\),
since \(N(u)=13\). For the ordered pairs
\((\pi,\zeta),(\pi,2),(\pi,u),(\zeta,2),(\zeta,u),(2,u)\)
the sums of tame exponents away from \(3\) are respectively
\(0,2,0,1,1,0\bmod3\). At the inert \(2\), \(\mathbb F_4\)
has \(\pi\equiv u\equiv\zeta^2\); at the place over \(13\)
dividing \(u\), \(\zeta\equiv9,\ \pi\equiv5\) and
\(5^4\equiv1,\ 2^4\equiv\zeta^2\bmod13\).
These compute all entries by the tame formula and reciprocity
on the basis itself. Nondegeneracy shows four independent
classes. They span: \(1+\pi^5\mathcal O_K\) consists of cubes
by Hensel (\(v_\pi(3)=2\)); units modulo \(\pi^5\) number 162;
the subgroup of cubes there has at least six elements since
\(8=2^3\) has order six modulo integer \(27\). Thus at most
27 unit classes and three valuation classes exist.

In an actual norm-one ratio \(r=F/G\), the \(\pi\)-valuation is
zero. Write its basis coordinates \((0,\beta,\gamma,\delta)\).
For a rational \(L=3^b L_0\) with \(L_0\) a \(3\)-unit, write
\(L_0\equiv\pm2^\ell\bmod9\), \(\ell\in\mathbb F_3\). The
unit class is indeed determined modulo9 by the usual rational
\(3\)-adic Hensel cube test (or by the bijection
\(1+3\mathbb Z_3\to1+9\mathbb Z_3\) under cubing).
Since \(\pi^2=-3\zeta\), the class of \(L\) has coordinates
\((2b,2b,\ell,0)\), and the explicit wild exponent is
\[
                          h_\pi(r,L)=2\ell\beta+2b\delta .
\tag{3}
\]
To find the three unit coordinates, divide numerator and
denominator by their common \(\pi\)-power before reducing
modulo \(\pi^5\). The residue of \(A+B\zeta\) is encoded by
\((A\bmod9,(A+B)\bmod27)\), since
\((\pi^5)=(9\pi)\). Check the 27 powers of the three unit
basis elements against the six unit cubes modulo \(\pi^5\).
This is a finite exact procedure.

For \(L=3\) no tame terms remain. The mod9 equation first
puts \(x,y,z\equiv1\bmod3\). Evaluating (3) or the finite table
on those units gives \(\delta=0\) exactly when
\(x\equiv y\bmod9\); the mod27 cubic equation then gives the
same residue for \(z\). This recovers the Cassels restriction
discussed in CT–W Remark 5.7. It is specific to a level with no
away-from-3 tame terms; do not impose it at arbitrary \(L\).

The [exact finite regression](../experiments/signed_triple_cubic_reciprocity_checks.py)
checks the wild matrix by tame reciprocity on the basis, the
finite Cassels table, and both inert and split terms on actual
distinct signed triples. For example \((x,y,z)=(1,3,-7)\)
has \(L=-315\), wild term \(1\), inert \(5\) term \(1\)
and both split \(7\) terms \(2\). Their sum is zero mod3,
but no individual prime vanishes in that example.

## 3. Why the original native axes are mostly blind

For a real block \(d=a^3+b^3-c^3-e^3\ne0\), choose signed
corner \(a\) and the complementary triple \((b,-c,-e)\),
\(L=d-a^3\ne0\). The last nonzero assertion holds on the
distinct nonzero absolute piece by Fermat's theorem for
exponent three. (The other roles are identical after
including their signs.) Let \(p\) be its true own prime
and \(q,s\) the two true crossed primes, \(q\mid a-e\) and
\(s\mid b-c\), with all actual marked roots units. Then
\(d\equiv0\bmod p\) and \(L\equiv-a^3\bmod p\);
also \(L\equiv-e^3\bmod s\). Therefore the own \(p\) and
the crossed mark **not incident to the corner** are unit
local cubes of \(L\) and have zero contribution. The remaining
native \(q\) is blind as long as it does not divide \(L\);
even if it divides \(L\) it need not give nonzero evaluation.
All these statements concern the actual original roots,
not virtual local mates.

There is only one composite rational relation (2) for a fixed
noncube \(L\) from this surface. Over \(K\) the second basis
class in CT–W Proposition 2.1 is anti-invariant under
conjugation. On a rational point its invariants vanish at
inert/ramified places, and cancel in pairs at split places;
hence its global sum gives no extra rational-point equation.
Changing the coordinate order gives at most the same
cyclic class modulo constants. An actual triple on the
receiver cannot be assigned a different \(L\) because a
source with the same \(d\) has a different corner; the receiver
level is \(d\) minus its own actual signed corner cube.
The shared-corner situation uses the same \(L\) and the same
composite relation. Comparing two actual triples at that
level multiplies their symbols but does not increase the
rank. Cubic scaling of different levels can identify two
twists only when their cubeclasses coincide, an already small
sector by §4. At fixed \(L\) the total number of possible
vectors of tame exponents is at most
\(3^{O(\omega(L))}=M^{o(1)}\). Without additional weighted
distribution this information alone gives no power saving.

## 4. A true weighted bound forcing fresh nonnative conductor

Give the complete first real marked block, hence exact \(d\),
and a nonzero polynomial-height integer mask \(K_0\) that
may depend on it. Include 3. For a chosen receiver signed corner
\(a\) choose \(K_0\) independently of its other unknown roots.
Write \([L]_3\) for the rational cubeclass of \(L=d-a^3\),
where \(-1\) is a cube. Its conductor support is the primes
with \(v_p(L)\not\equiv0\bmod3\). Suppose the product of these
primes *outside* \(K_0\) and the receiver's own actual native
\(p,q,s\) is at most \(V\). Only its incident crossed \(q\)
can be active among these native labels by §3. Another
polynomial-height known set may be included in \(K_0\).

Enumerate the \(O(Q)\) possible \(q\)'s in its power band,
where \(q\asymp Q\); if choosing a bottom corner use its
corresponding \(s\)-band instead. For each such label there
are at most \(M^{o(1)}V\) possible \([L]_3\)'s: enumerate the
outside radical up to \(V\), assigning exponents 1 or 2,
and the cube-free divisors supported on \(K_0q\), at
divisor-size cost. The \(V\) under consideration has at most
polynomial height; a bound on the whole outside cube-free
part instead of its radical gives the same result. For any
one supplied \([L]_3\), say \(L=e u^3\) with \(e\) a positive
cube-free integer and \(u\) signed, one has the exact
inhomogeneous norm
\[
                             a^3+e u^3=d .
\]
This admits only \(M^{o(1)}\) possibilities for \(a,u\) of
the true heights. For \(e=1\) factor the nonzero binary sum.
Otherwise use the integral element \(a+\sqrt[3]e\,u\) in the
pure cubic ring of integers; its ideal divides the rational
integer ideal \((d)\). Bounded degree gives divisor-many
ideal choices. The bounded-height unit pack is uniform:
embedding upper bounds follow from actual data, lower bounds
from the nonzero fixed norm, and bounded-degree algebraic
integer units have uniform log separation modulo torsion.
This is the same elementary norm argument as in the
[fixed-corner cuts](five-anchor-multipole-rational-curves.md).

Once \(a,q\) are known, the true incident crossed mate \(e_0\)
belongs to its actual \(q\)-light row, so costs only
\(M^{o(1)}n/Q\). Here the \(q\)-light deletion is taken on
the original actual input, common to the retained sets for
different \(s\), as in the inverse. The remaining two actual
roots have a prescribed nonzero binary cubic difference
and hence divisor-many completions. Zero would repeat an
opposite actual root, excluded. The other native labels
attach by their actual nonzero gaps at divisor cost (or are
already fixed). Thus the \(Q\) choices of an **unknown** active
native label exactly balance the \(n/Q\) mate cost, giving
a uniform \(M^{o(1)}Vn\) receiver bound per full source.
No local equidistribution on the actual marked roots was used.

At the [real \(p,d\)-only marked square](paired-both-open-four-exclusive-primes.md)
the raw source count is \(M^{o(1)}n^4/P\) and the square lower
is \(T/(P^2(\log n)^{O(1)})\). Thus the small-conductor pairs
cost \(M^{o(1)}Vn^5/P\), negligible for
\(V\le n^{\delta-a-\xi}\) with \(T\ge n^{5+\delta}\), \(P=n^a\)
and fixed inverse slack. This applies to all four receiver
corners and both orientations by a finite union. In particular
the possible tame support of **every** true corner is forced
to extend substantially outside the whole other-block support
one is given, and outside its own native labels. It says
nothing about whether individual new local evaluations are
nonzero or independent.

At the fully locked \(p,q,s,d\) square the corresponding
cost improves: after \(a\) is fixed by a class, the mate
\(e_0\equiv a\bmod q\) has at most three residue classes at \(s\)
because \(e_0^3\equiv a^3-d\bmod s\). The common actual
\(q s\)-score-injective retained set has at most one actual
root in each combined ordinary cell. Thus the receiver
completion is \(M^{o(1)}V\) and the small-conductor bound is
\(M^{o(1)}Vn^4/P\). Against the true fully locked lower
\(T/(P^2QS)\) this saves a power for
\(V\le n^{1+\delta-a-b-b'-\xi}\), \(Q=n^b,S=n^{b'}\).
Do not substitute this argument at a \(q\)-only lock with
unknown \(s\).

Finally, even if a source and receiver have different exact
levels but the same cubic twist, once the source is fixed
the receiver has a supplied \([L]_3\), so its actual corner
has divisor-many possibilities by the same norm. Expose one
other actual root, then complete the nonzero binary score.
The resulting \(M^{o(1)}n^5/P\) pair-count cut extends to a
short menu of relative cubeclasses. A comparison of at most
two receiver corner classes to a supplied class similarly
costs \(M^{o(1)}n\) per source: fix one actual corner and use
the norm to pin the other, then complete the last binary
difference. The free incident-label balancing proved above
is for a **single** corner conductor, not for arbitrary two
or more simultaneous conductor words.
