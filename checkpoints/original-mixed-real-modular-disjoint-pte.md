# Disjoint genuine words on one mixed real and congruence row

**Proved here, not an unrestricted eighth-moment bound.** This extends
the [return bridge](original-return-bridge-bounded-pte.md). It works on
the actual integer alphabet without taking a subset in a single residue
class. The same words have a common raw total, nearly equal square
totals, an exactly equal score residue, **and** well separated integer
scores. They can be made pairwise disjoint, including internally.
The congruence can also be replaced by a much more arbitrary additive
tag, with a width cost specified below. The main node stays **OPEN**.

## 1. A mixed row

Let \(f(x)=a x^3+b x^2+c x+d\) be a fixed integral cubic,
\(a\ne0\), and let \(\mu\) be a law on \([-M,M]\cap\mathbb Z\)
of maximum atom \(\le1/n\). Take \(1\le M\le n^C\), \(C\ge2\)
fixed, \(L=\log n,\ E=L/\log L\), and \(0<\eta<1\). Choose
\[
 1\le D\le n^{3-\eta}\text{ an integer},\qquad
 1\le Q\le M^2,\qquad 1\le W\le n^{3-\eta}.
\]
No power or divisibility convention on \(D,Q,W\) is needed.
Assume, for fixed \(A\ge0\), that
\[
 R=(QM+W)^{1/3},\qquad
       \sup_{I:\,|I|=R}\mu(I)\le e^{AE}/n,                         \tag{1}
\]
where \(I\) ranges over real intervals of length \(R\).
Write \(S_j\) for the sum of \(x^j\) in one positive word and
\(S_f\) for its sum of scores. Use \(t\) iid draws from \(\mu\)
and for a second independent such word use primes. A row is
\[
              U=\big(S_1,\lfloor S_2/Q\rfloor,S_f\bmod D\big).
\]
Then uniformly for \(t_0\le t\le L\),
\[
 \boxed{\quad
 \Pr(\text{bad pair}\mid U=U')\ \le\
 \exp\left(\log^+\frac{M^3D}{n^6Q}+C_1 E-c_1 E\log t\right).
       \quad}                                                       \tag{2}
\]
A pair is bad if \(|S_f-S'_f|\le W\) **or** any two of the \(2t\)
letters are equal. The same bound holds conditioning instead on
\(S_1=S'_1,\ |S_2-S'_2|\le Q,\ S_f\equiv S'_f\pmod D\).
The constants may depend on \(f,C,\eta,A\). The result is useful
only when the right side is small.

* In particular for \(M\le n^2 e^{BE}\), \(B\ge0\) fixed,
  \(n^{1-o(1)}\)-separated roots with uniform weights,
  \(1\le D\le Q\le n^{1-\eta}\), **all** the stated \(W\)'s work:
  (1) holds with \(A=0\) for large \(n\). For any fixed \(P>0\)
  some fixed order \(t\) gives at most \(e^{-PE}\) in (2).
  For \(M\le n^{2+o(1)}\) one instead has \(\le n^{-c_2\alpha}\)
  at \(t=\lfloor L^\alpha\rfloor\) for each fixed \(0<\alpha\le1\);
  a local bound \(n^{-1+o(1)}\) in (1) suffices in this case.
* More generally replace the residue tag by a sum of arbitrary
  per-letter tags \(g(x)\) in a product of a **fixed** number of
  finite cyclic groups of total order \(D\). For this version take
  \(DW\le n^{3-\eta}\). The tags can depend on the set, \(n\)
  and the parameters but are fixed before drawing the two words.
* The **exact square** version has \(U=(S_1,S_2,S_f\bmod D)\)
  (or the alternative tags). Use \(Q=1\) in (2) but just
  \(R=W^{1/3}\) in (1), and for the non-row formulation require
  \(S_2=S'_2\). Thus for \(D=W=1\) the disjointness conclusion at
  fixed order also applies to **all** sets of \(n\) distinct roots
  in \([-n^2,n^2]\), without separation.

If the right side is at most \(\delta<1/4\), weight the rows by
\(\Pr(U=u)^2/\Pr(U=U')\). At least half this weight is on rows
on which the conditional bad-pair probability is at most \(2\delta\).
On each such row one can take \(\gg1/\delta\) pairwise disjoint
\(t\)-element subsets with pairwise score differences of absolute
value \(>W\). To see this, discard words with internal repeats
(their conditional mass is \(\le2\delta\)), and normalize. Two
independent retained words are a bad pair with probability at most
\(8\delta\). Draw \(J=\lfloor1/(16\delta)\rfloor\) retained words,
and remove one endpoint of each bad pair; the expected number of
bad pairs is at most \(4\delta J^2\). This proves the claim for
small \(\delta\); one retained word suffices for the other values.
Every remaining pair gives a **nonzero** true defect divisible
by \(D\) in the score-residue version. This is not a statement about
all positive rows with unweighted counting.

## 2. The bridge and the true vertical section

For clarity take the least nonnegative representative in each cyclic
component, and write \(r(x)\) for this integer vector (the main case
is \(r(x)=f(x)\bmod D\)). Apply the bridge with
\[
 V(x)=(x,\lfloor x^2/Q\rfloor,r(x),\lfloor f(x)/W\rfloor),
 \qquad \pi(u,v,r,w)=(u,v,\bar r)
\]
where \(\bar r\) reduces componentwise. The full group is still
a fixed-dimensional integer lattice, not the torsion group.
Write \(a_j,b_j\) for the exact return probabilities of \(j\)
steps \(V(X)-V(X')\) and their projections respectively. In
particular the second coordinate in \(b_j\) requires **equal sums
of floors**, not equal floors of sums. The distinction will be
paid in §3.

We use the following dichotomy, uniformly for \(t_0\le t\le L\):
\[
       a_t/b_t\le n^{-c_0}
       \quad\text{or}\quad
       G:=\log(a_6/a_t)\ge c_0 E\log(t/6).                             \tag{3}
\]
Here and below \(t_0\) is large enough, in particular \(t_0\ge384\).
To verify the changes to [§2 of the bridge](original-return-bridge-bounded-pte.md#2-a-relative-growth-dichotomy),
suppose both alternatives fail. All support sizes up to order \(2L\)
are polynomial, all projected difference atoms are at most the
corresponding \(b_j\), and all other arguments leading to (6) there
take place on the **full** integer lattice. Its compact dual has
as many axes as integer coordinates, so one small independent frequency
per axis in the short Bohr construction again recovers the full
integer vector. With \(h=1+\log L+G/\log(t/6)\), this gives a symmetric
convex progression \(P=\lambda(\Lambda\cap\mathcal C)\) of rank
\(O(h)=o(L)\), with a translate containing the \(V(x)\) of at least
\(n\exp(-O(h\log(2h)))\) distinct actual roots. Moreover, writing
\(B=\log(b_t/a_t)\), **every** translated fibre satisfies
\[
              |P\cap\pi^{-1}(u)|\le
              K:=\exp\big(B+O(G+h\log(2h))\big).                      \tag{4}
\]
Indeed the translates of this slice by representatives of different
labels of \(\pi Z_0\) have distinct projected labels, exactly as for
the zero fibre in (7) there. This includes the finite components.

For an address \(z\) of such a root add two true integer coordinates
\(y=x^2,w=f(x)\). Use the symmetric body
\[
       z\in\mathcal C,\qquad
       |y-Q\lambda_2(z)|\le Q,\qquad
       |w-W\lambda_{\rm last}(z)|\le W
\]
in the product with two real axes. The addresses are in a common
translate (use the original progression shift in the last two
inequalities, multiplied by \(Q,W\) respectively). In the main case
intersect the product lattice with the finite-index condition
\(w\equiv\lambda_r(z)\pmod D\) on **differences**; all true
address differences satisfy it. The readings on differences are now
\((\lambda_1,y,w)\). On the exact vertical slice the first one is
zero, and \(y=0\) forces \(|\lambda_2(z)|\le1\).
For any of these three possible integer coarse square labels, fix
one residue in the third coarse coordinate. There are at most \(K\)
full labels of \(P\) by (4). Each gives at most \(1+2W/D\) possible
integer \(w\)'s, by the true lattice congruence. Thus the number
of **all** vertical third readings is at most \(3K(D+2W)\).
This counts even spurious chart points and works for real \(W\).
With arbitrary tags omit the lattice condition: the bound becomes
\(3KD(1+2W)\).

In both cases the [exact-vertical occupancy theorem (2)](original-vertical-convex-occupancy-projected-cubic-spectrum.md)
now gives
\[
 n e^{-O(h\log(2h))}\le (9K n^{3-\eta})^{1/3} n^{o(1)}.
\]
Since \(h\le 1+\log L+c_0 E\) and \(G,B\le c_0 L\), this is
impossible for sufficiently small \(c_0\). This proves (3).

## 3. Start, unrounding, and deleting *all* repeated letters

A full return at order six gives
\[
 \Delta_1=0,\qquad |\Delta_2|\le6Q,\qquad
                  |\Delta_3|\ll_f W+Q,
\]
where \(\Delta_j=S_j-S'_j\). Indeed \(|S_f-S'_f|\le6W\), and
the lower terms have the displayed bounds. After replacing \(x\)
by \((x+2M)/(4M)\) the three normalized differences are
\(O_f(R^3/M^3)\), including the quadratic term in the translated
cube. In the exact square case \(\Delta_2=0\) and the same estimate
holds with \(R^3=W\). Thus
[Schippa's real cubic decoupling, Theorem 1.7 (7)](https://arxiv.org/html/2302.10884v3#S1.SS2)
as used in [the bridge, §3](original-return-bridge-bounded-pte.md#3-quantitative-start-including-coarse-third-readings)
gives
\[
                    a_6\le n^{-6}\exp(O(E)).                         \tag{5}
\]
In detail the positive Fourier bump test has physical radius a
small fixed multiple of \(M^3/R^3\), and cap scale comparable to
a sufficiently large fixed multiple of \(R/M\). Condition (1) and
covering the raw support ensure \(R/M\le n^{-1+o(1)}\); the
sum of squared cap masses is \(O(e^{AE}/n)\) by bounded overlap.
The additional exact residue or tag conditions are simply dropped
at this initial estimate. The local \(n^{-1+o(1)}\) version costs
\(n^{o(1)}\) instead of \(\exp(O(E))\).

Let \(B_t=\Pr(U=U')\) and \(N_t\) be the probability of that event
and \(|S_f-S_f'|\le W\). Either of the two square conventions for
one word has at most \(t+1\) options given the other. Cauchy within
each value and summation, or comparison with the joint refinement,
gives
\[
 b_t/(t+1)\le B_t\le(t+1)b_t,\qquad
                b_t\gg Q/(t^2 M^3D).                                  \tag{6}
\]
The second assertion uses the number of possible projected positive
sums and \(Q\le M^2\).
Directly \(N_t\le (2t+5)^{O(1)}a_t\): the signed sum of the coarse
square readings has modulus \(\le t+1\), the coarse score sum also
has modulus \(\le t+1\), and each integer tag difference is one
of \(O(t)\) multiples of its modulus. Each full difference atom
costs at most \(a_t\). The same upper bound holds for the relaxed
test \(|\Delta_2|\le Q\) with the other lower equalities, whose
lower probability is at least \(B_t\). In particular (3), (5),
(6) imply (2) for the close-score event, decreasing \(c_1\)
in terms of \(c_0\) in the first alternative since \(E\log t\le L\).

For a repeat across the two words at two fixed positions, sum
over the common letter at cost \(\sum_x\mu(x)^2\le1/n\).
The projected difference of the remaining words must have zero
raw sum and tag, and coarse square difference of modulus at most
\(t+1\); its probability is at most \((2t+3)b_{t-1}\).
For a repeat on just one side at two fixed positions, the same
argument requires a specified shift between independent projected
sums of lengths \(t-2,t\), up to the \(2t+3\) square options. By
Cauchy each such atom costs at most \(\sqrt{b_{t-2}b_t}\).
By log convexity and \(b_0=1\),
\[
       b_{t-1}/b_t,\quad (b_{t-2}/b_t)^{1/2}
       \ \le\ b_t^{-1/t}\ \le n^{O_C(1/t)} .
\]
Divide by the lower bound in (6) comparing \(B_t\) to \(b_t\)
and sum over the fewer than \(2t^2\) pairs of positions. For
\(t_0\) sufficiently large and \(t\le L\) this costs at most
\(n^{-1/2}\) conditionally. This proves (2).

## 4. Relation to the scalar question and a sharp limitation of this start

In the hypothetical critical [low-fold model](original-critical-all-grids-and-raw-square-lifting.md)
one can thin to \(n^{1-o(1)}\) letters with spacing \(n^{1-o(1)}\),
by the short-gap estimate there. This makes (1) available at
\(D=Q\le n^{1-\eta}\) and \(W\le n^{3-\eta}\), relabelling the
thinned cardinality by \(n\). At this modulus there can still be
\(n^{2+o(1)}/D\) true score aliases per residue at a fixed order.
The result does not contradict that stock. Neither may one replace
a subpower loss in thinning by a fixed \(e^{BE}\) loss, or apply
a fixed-fold hypothesis directly to growing \(t\).

At \(D=Q\asymp n^2,\ M\asymp n^2\), even if \(W=1\),
the bump proof would have \(R\asymp n^{4/3}\); (1) is then
impossible by covering. Decreasing \(Q\) to \(n\) charges a whole
power through (6). A possible next test is to keep both lower
power sums exact on true pairs of letters of the **same** residue
modulo \(p\asymp n^{2/3}\), with the residue allowed to vary between
positions. After dividing all three differences by \(p\) the
first two ranges are \(O(M/p),O(M^2/p)\), and preserving the
score modulo \(p^3\) costs only \(p^2\), putting the lower support
back at order \(M^3\) up to word factors. The diagonal must be
removed and an initial full-return estimate remains unproved for
that chord law.

The [exact finite audit](../experiments/original_mixed_pte_disjoint.py)
checks the rounding and repeat bounds on genuine words, including
nonuniform laws, arbitrary tags, nonintegral widths, and a nontrivial
disjoint example. It is not evidence of an asymptotic power by
numerical fitting. For the scalar fifth-scale control \(f=x^3\)
on \(n[1,n]\), the eighth moment is \(\ge n^5/4\) by Cauchy on
the fourfold sums after dividing by \(n^3\). No bound strictly
below that scale is inferred.
