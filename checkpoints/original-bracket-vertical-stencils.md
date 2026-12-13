# Fixed-order cubic expansion for nested bracket and tame rounded charts

**Proved on this class, with a projected spectral consequence.** A
short-neighbour argument replaces the need to control both endpoints
of a prescribed line after removing carries. It handles arbitrarily
nested **fixed-complexity** floors of real polynomials with coefficients
of any size. It also handles rounded maps from fixed definable families
under the height condition below, including nonpolynomial curves. This
does not supply such descriptions for arbitrary sparse sets.

## 1. Input and conclusions

Let \(\mathcal B=\prod_{i=1}^m [T_i]\) be an integer box,
\(N=\prod_i T_i\to\infty\), with \(m\) fixed. Let
\(U\subseteq\mathcal B\), \(|U|=N^{1-o(1)}\). Suppose
\(x(u),u\in U\) are distinct integers in \([-N^C,N^C]\), \(C\) fixed.
We allow either of these parameterizations:

1. **Bracket polynomials.** Fixed boundedly many additions,
   multiplications, real constants and floors, in any order with
   nesting. The constants can depend on \(N\), without height limits.
   Canonical polynomial residue digits of arbitrary positive integer
   moduli are included, by \(P-q\lfloor P/q\rfloor\).
2. **Tame rounded charts.** Fix any o-minimal expansion of the real
   field. Successively compute a fixed number of integer values
   \[
       y_j=\lfloor \Phi_j(u,y_1,\ldots,y_{j-1})\rfloor .
   \]
   Each \(\Phi_j\) is either a polynomial of bounded degree with
   arbitrary real coefficients, or a member of a fixed definable
   family, with real parameters allowed to vary, whose value at
   indices in \(U\) has absolute size at most \(N^{C'}\), \(C'\)
   fixed. Outputs need only be defined along the used inputs; for a
   partial map one may give it value zero off its definable domain.
   Take \(x\) as the last integer value. Any final definable
   expression which is already a true integer of the stated height
   on \(U\) can be given an extra floor. This second class includes
   the first. For example, semialgebraic roots and reciprocal
   expressions may be rounded and used in later polynomials. The
   polynomial-height proviso is on **nonpolynomial floor arguments**
   themselves, not just the final answer.

Write \(X=x(U)\). For every fixed integral cubic \(f\) and every
fixed \(\epsilon>0\), some fixed positive integer \(k\) satisfies
\[
 \max_{s,t}|\{\textstyle\sum_{i=1}^k f(x_i):x_i\in X,\
       \sum_i x_i=s,\ \sum_i x_i^2=t\}|\ge N^{3-\epsilon}.             \tag{1}
\]
In addition,
\[
 \left|\left\{\gamma\in\mathbb T:
       \sup_{\alpha,\beta}
       \left|\sum_{x\in X}w_x e(\alpha x+\beta x^2+\gamma f(x))\right|
                 \ge N^{1-o(1)}\right\}\right|\le N^{-3+o(1)}
                         \qquad(|w_x|\le1).                           \tag{2}
\]
The exponents have their sequence meaning. Fixed parameters include
the chart complexity, definable families and height exponents, not
the individual coefficients, box sides, or the retained \(U\).
No distributional assumption on the retained indices is needed.
It suffices to have a full-exponent set of distinct genuine readings
by taking one index per value.

Equation (1) is a **positive** fibre, also giving the same number
of different signed defects at both lower moments zero by subtracting
one word. Equation (2) is a maximum over **all** quadratic lower
phases, not just the scalar line. In particular the band it controls
gives at most \(N^{5+o(1)}\) of the scalar \(T_8\), and the full
\(T_8\) of the class is \(\le N^{6-\nu}\) for some \(\nu>0\) at fixed
parameters. To see the latter, a sequence with \(T_8\ge N^{6-o(1)}\)
would have a scalar high band of amplitude \(N^{1-o(1)}\) and measure
\(\ge N^{-2-o(1)}\) by the
[true fourth moment bound](original-short-bohr-rank-and-single-log-eighth-saving.md)
and a sufficiently slowly falling amplitude cutoff.
There is no fifth-scale assertion here for all intermediate amplitudes.

## 2. Exact ordinary polynomials on long arithmetic subprogressions

The only univariate recurrence needed is
[the elementary monomial estimate, §3 (8)](original-rich-cubic-dilates-and-many-polynomial-digits.md):
for fixed \(j\ge1\), any real \(\theta\) and all large \(S\), some
\(1\le t\le S^{1/2}\) satisfies
\(\|t^j\theta\|_{\mathbb R/\mathbb Z}\le S^{-c_j}\), for a constant
\(0<c_j<1/4\) depending only on \(j\). We do not assume uniform
distribution of polynomial sequences. For related progressions with
slow nilsequences compare Leng–Sah–Sawhney,
[§2, Lemma 2.1](https://arxiv.org/pdf/2402.17995#page=4).
Small variation alone would not give exact floors at discontinuities,
so we spell out the needed elementary partition.

Let \(P\) be an ordinary real polynomial of degree at most \(D\) on
a run of \(S\) successive integer parameters. Partition into integer
arithmetic progressions, in their own coordinates \(z=0,\ldots,s-1\).
One can arrange that each has \(s\ge S^{c(D)}\) and
\[
                     P=J+R,\quad J\in\mathbb Z[z],
         \qquad R\in\mathbb R[z],\quad |R|\le D+1                       \tag{3}
\]
on its whole real parameter segment, with degrees \(\le D\).
The bound here is for the **remaining** part \(R\), not \(P\).
In this first partition no points need be discarded.

Indeed maintain \(P=J+R+Q\) after reparameterization, with \(J\)
integral, \(R\) a sum of at most \(D-j\) terms bounded by one,
and \(Q\) of degree \(\le j\), starting with \(j=D\).
On a current progression of length \(s\) use recurrence for the
coefficient \([z^j]Q\). Split by residues modulo \(t\), then split
each residue run into blocks of lengths between \(A\) and \(2A\),
\(A=\lfloor s^{c_j/(2j)}\rfloor\), which is possible since each run
has length \(\gg\sqrt{s}\). Rebase **each** block by \(z=z_0+t v\).
The new top coefficient of \(Q\) is an integer plus an error of size
\(\le s^{-c_j}\); send its integer monomial to \(J\) and the error
monomial to \(R\), since \(s^{-c_j}(2A)^j\le1\) for large \(s\).
All displaced lower terms stay in the next \(Q\) with no size
requirement. The old error remains bounded by restriction. Descend
to the constant and split off its floor. Finitely many power-length
refinements give (3).

To get an exact floor, \(\lfloor P\rfloor=J+\lfloor R\rfloor\).
There are \(O_D(1)\) integer levels of \(R\) to check. Their
preimages and complementary intervals split the segment into
\(O_D(1)\) pieces with constant floor, also when \(R\) is constant.
Discard pieces with fewer than \(\sqrt{s}\) integer places. This
costs \(O_D(s^{-1/2})\) of that progression. On all remaining
progressions the floor is an exact ordinary polynomial. In particular
there is no restriction to coefficients initially close to integers.

Iterating in expression order proves the following on every affine
integer line block of length \(L\) for the bracket-polynomial class:
apart from \(O(L^{1-c})\) places it partitions into progressions
of lengths \(\ge L^c\) on each of which \(x\) agrees with a real
polynomial of degree at most \(D_*\). Here \(c>0,D_*<\infty\)
depend only on the fixed complexity. Already computed polynomials are
preserved by restriction and affine reparameterization. All losses
remain power-small because the number of operations is fixed and
the total length of pieces never increases.

## 3. Allowing polynomial-height tame floor arguments

For the second class take \(L=\lfloor N^\eta\rfloor\) with arbitrarily
small **fixed** \(\eta>0\). We need the same partition **on the true
occupied slots**, i.e. progressions are disjoint within the block,
and the number of occupied slots not covered is \(O(L^{1-c})\).
Here \(c,D_*\) may additionally depend on \(\eta,C'\) and the fixed
families. That dependence does not enter the number of directions
used in §4.

Suppose earlier floors have been made ordinary polynomials on a
progression of length \(s\ge N^\theta\) for some fixed \(\theta>0\).
A new nonpolynomial floor argument is there a member \(g(z)\) of a
fixed definable family: all previous polynomial coefficients and line
data can be treated as real parameters. First clip to
\([-N^{C'},N^{C'}]\), which changes no occupied value. For any fixed
integer \(l\), split the real interval into boundedly many pieces
on which \(g\) is \(C^{l+1}\) and \(g^{(l)}\) has fixed weak sign
and is monotone, with isolated points allowed separately.
This is uniform by cylindrical cell decomposition with parameters
first, applied also to the signs of the definable derivatives
on smooth cells; see van den Dries–Miller,
[§4, 4.1–4.2](https://people.math.osu.edu/miller.1987/newg.pdf#page=11).
The same uniformity applies to level comparisons with real polynomials
of bounded degree.

Remove a margin of \(2s^{2/3}\) from all piece boundaries and the
isolated points, at a cost of \(O_l(s^{2/3})\) slots. At every remaining
point \(z\), use an interval of length \(s^{2/3}\) toward the side
where \(|g^{(l)}|\) is nondecreasing. The \(l\)-th finite difference
with step \(s^{2/3}/l\) there has absolute value at most
\(2^l N^{C'}\) and, by its iterated integral formula and constant
derivative sign, at least \((s^{2/3}/l)^l|g^{(l)}(z)|\). Hence
\[
                    |g^{(l)}|\ll_l N^{C'}s^{-2l/3}.
\]
Split the trimmed intervals into blocks of length \(\lfloor s^{1/3}\rfloor\),
discarding shorter tails. On each block the Taylor polynomial \(P\)
of order \(l-1\) at its start approximates \(g\) to within
\(O_l(N^{C'}s^{-l/3})\le1\) for \(l>3(C'+1)/\theta\). Apply (3)
to \(P\). In the resulting progression coordinates \(g-J\) is
bounded by \(l+1\), and is definable in a fixed family (including
the bounded-degree \(J\) with arbitrary coefficients). Split by
its boundedly many integer levels, each with uniformly boundedly
many intervals and points, and discard short pieces exactly as in §2.
This gives **exact**, not approximate, values of \(\lfloor g\rfloor\)
on the retained occupied slots. All steps have bounded depth and only
reduce a fixed length exponent to another positive one. This proves
the required partition on iteration. The power bound on the
nonpolynomial arguments matters, since otherwise the Taylor order
need not stay fixed.

## 4. Many directions and close neighbours on the same true input

Take \(0<\eta<1/(2m)\), \(L=\lfloor N^\eta\rfloor\).
Use all nonzero integer directions \(h\) with
\(0\le h_i\le T_i/L\). There are at least \(N/L^m-1\) such
directions; no primitivity or comparable side lengths are required.
For each fixed \(h\), the cosets of \(h\mathbb Z\) cut the box into
chains, with at most \(\sum_i h_i N/T_i\le mN/L\) starts by testing
whether the preceding point exits some side. Cut each chain into
\(L\)-blocks and pad its final short block, treating padded slots as
unoccupied. The total slot count is at most \((1+m)N\).
The partition above now misses only \(O(NL^{-c})\) occupied slots.

Write \(\alpha=|U|/N=N^{-o(1)}\). For this \(h\), all but a
small fraction of occupied slots lie on progressions with occupied
density \(\ge\alpha/(10(1+m))\), using the total slot count. On a
progression of length \(s\) at most \(1+s/Q_0\) occupied slots have
no occupied successor at distance at most
\(Q_0=\lceil 10(1+m)/\alpha\rceil\) in progression coordinates,
by summing successive gaps. The total of the added ones is at most
\((1+m)N/L^c\). Thus \(\gg |U|\) true starts \(a\) for each direction
have a suitably dense progression and a successor \(b\in U\) of
the form
\[
             b=a+q t h,\qquad 1\le q\le Q_0=N^{o(1)},                   \tag{4}
\]
where \(t>0\) is the progression step in the original line block.
The step \(t\) need not be subpower. We do not assume that the
prescribed pair \(a,a+h\) stays together after removing carries.

Fix one \(a\) serving \(\gg N/L^m\) different directions. For any
fixed distinct \(b\), the integer \(qt\) divides a nonzero coordinate
of \(b-a\), hence has \(N^{o(1)}\) possibilities by the divisor bound,
and each determines \(h\). This gives
\(N^{1-m\eta-o(1)}\) different targets at this one source. By
injectivity their physical roots are different, too.

## 5. True secant slopes and vertical transfer

In each selected progression center the integer parameter at \(a\).
In \([-s,s]\) we have \(s N^{-o(1)}\) genuine occupied positions
and a vector polynomial
\(P(z)=G(x(z))=\sum_{j=0}^D c_j z^j,\ G(w)=(w,w^2,f(w))\),
of bounded degree \(D\le3D_*\), interpolating those readings.
In particular \(P(q)-P(0)=G(x(b))-G(x(a))\). Apply the descending
coefficient step of the [vector stencil theorem, §3](original-full-digit-vertical-pairs.md)
with scale \(s\). For each \(j\ge1\) it gives a translated list of
multiples of \(c_j\) in a bounded balanced signed fold of \(G(X)\)
on labels \(A_j\subset[-C_D s^j,C_D s^j]\) of size \(s^j N^{-o(1)}\).
All losses are uniform since \(L^c\le s\le L\) and the degree is
bounded for fixed \(\eta\).

Use a **common** label length \(R=\lfloor L^{c/2}\rfloor\).
For \(v\in[1,R]\), shift \(q^j v\) into \(A_j\) independently for
each \(j\) by a random integer of absolute size
\(\le C_D s^j+Q_0^j R\). Each event has probability \(N^{-o(1)}\);
thus some shifts work simultaneously on \(R N^{-o(1)}\) labels.
Summing the resulting words gives one translated list of that size,
of exact slope \(\sum_{j\ge1} q^j c_j=P(q)-P(0)\).
Using a common \(v\), not a common increment before removing carries,
is essential here.

By [§2 (3) and §5 of that theorem](original-full-digit-vertical-pairs.md),
for any fixed \(0<\tau<c\eta/2\), some bounded signed fold thus has
at least \(N^{3-3m\eta-3\tau-o(1)}\) different last coordinates with
both lower coordinates exactly zero. Choose \(\eta\) small relative
to \(\epsilon,m\), then \(\tau\) sufficiently small, and use the
bounded-scale Ruzsa transfer in its §5 to obtain the positive fibre
(1). The large dependence of the fold order on the chart parameters
and on \(\eta,\tau\) is allowed; the order does not depend on \(N\).

The argument applies on every full-exponent subcollection. If (2)
failed, the [projected high-set extraction](original-projected-high-vertical-equivalence.md)
would give one such subcollection whose every fixed signed vertical
fold has size at most \(N^{3-\delta+o(1)}\) for some \(\delta>0\),
contradicting the preceding result. The same link, §4, gives the
fixed-order **relative** lower-row collision inequality for
nonidentically distributed factors on these charts. In particular,
one need not replace a quadratic maximum by a mesh of \(N^{3C}\)
lower-angle cells.

## 6. Finite checks and limitations

The [finite regression](../experiments/original_bracket_vertical_stencils.py)
checks exact nested floors (including negative inputs), nonprimitive
directions and padded lines, nonzero real top errors via rational
arithmetic, shifted \(q^j\) lists and a genuine reciprocal example.
For \(X=[14]\), \(f=x^3\), it verifies \(T_8=1000514\),
full and lower four-tuple collision counts \(748954,1461626\),
maximum positive lower-row width \(6\) and \(103\) distinct signed
vertical differences over all rows. The distinction is real. For
interval inputs at general \(N\), every fixed row has at most
\(O_k(N^3)\) scores, while the true scalar major arc of width
\(\asymp N^{-3}\) gives \(T_8\gg N^5\). No excess is inferred from
these controls.

Arbitrary tables depending on the index do **not** constitute a
fixed definable family. Even a single floor of an unbounded exponential
can shift an arbitrary binary digit to the units place, so the tame
height hypothesis cannot simply be erased. No argument here recovers
a dense such chart from an unrestricted large spectrum. One next test
is whether a genuine small-doubling host in the projected extraction
forces many true local polynomial stencils **without** an input
parameterization. The unrestricted scalar node remains open.
