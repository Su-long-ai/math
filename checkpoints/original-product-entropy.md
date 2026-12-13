# An entropy partition gives sharp vertical growth for unboundedly many true digits

**Proved for the class below.** This replaces the bounded number of
parameters in the [stencil argument](original-bracket-vertical-stencils.md)
by as many as \(\log_2 N\) independent digit positions, for additive
readouts. The chart need only work on a subset of density \(N^{-o(1)}\).
There need be neither an interval in that subset nor a large Cartesian
product contained in it. In particular we allow **all** side lengths
and ranks in an integer progression of essentially optimal volume,
including a binary Hilbert cube of logarithmic dimension. This is not
a way to encode arbitrary sparse inputs at that volume.

## 1. Result

Take \(N=\prod_i T_i\to\infty\), with \(T_i\ge2\) integers. Let \(U\)
be a set of \(N^{1-o(1)}\) words in the box
\(\prod_i\{0,\ldots,T_i-1\}\), and \(X=\{x(z):z\in U\}\) be distinct
integers of absolute value \(\le N^C\), \(C\) fixed. Suppose
\[
         \left|x(z)-a_0-\sum_i a_i(z_i)\right|\le N^{o(1)}
                       \qquad(z\in U).                                \tag{1}
\]
The \(a_i\) can be **any real tables** for \(T_i\le B_0\), with
\(B_0\) fixed, and any real affine functions on larger alphabets.
No individual coefficient or table height condition is needed.
For \(d\ge2\) fixed write \(G(x)=(x,x^2,\ldots,x^d)\),
\[
         D_k(X)=\{w:(0,\ldots,0,w)\in kG(X)-kG(X)\}.
\]
For every fixed \(\epsilon>0\), some **fixed** \(k\) gives
\[
                         |D_k(X)|\ge N^{d-\epsilon}.                   \tag{2}
\]
In fact at a possibly larger fixed order there is one **positive**
fibre with all \(d-1\) lower moments held fixed and that many different
top readings. All words used are actual members of \(U\).

In particular for cubics and any weights \(|w_x|\le1\),
\[
 \left|\left\{\gamma\in\mathbb T:
    \sup_{\alpha,\beta}\left|\sum_{x\in X} w_x
        e(\alpha x+\beta x^2+\gamma f(x))\right|
            \ge N^{1-o(1)}\right\}\right|\le N^{-3+o(1)}.               \tag{3}
\]
Here \(f\) is any integral cubic with nonzero leading coefficient.
Thus the full-exponent scalar band contributes at most \(N^{5+o(1)}\)
to the eighth moment. For fixed \(f,C,B_0\) this also gives some
fixed saving from six for the total moment, **not** a fifth-power
bound for all amplitudes.

## 2. Product laws retain entropy on subpower events

We give all details since the conditioning will impose many dependent
constraints. Use natural logarithms. Suppose \(Z\) consists of
\(O(\log N)\) independent variables with bounded alphabets. Conditional
on any event of probability \(N^{-o(1)}\), call its new law \(Z'\).
It is enough that the relative entropy of the new law against the old
is \(o(\log N)\), which holds also for a marginal of such conditioning.
One can couple \(Z,Z'\) with
\[
                       \mathbb E d_H(Z,Z')=o(\log N).
\]
Indeed, sequentially couple each fresh original coordinate maximally
to the new conditional law given the preceding new coordinates.
Pinsker's inequality, Cauchy and the chain rule bound the expected
number of changes by the square root of (number of coordinates)
times (relative entropy divided by two).

The entire edit record has entropy \(o(\log N)\): pad the number of
positions to a fixed multiple of \(\log N\), bound the entropy of the
mask by subadditivity and concavity of binary entropy, and record the
two letters at each change. For **any** vector of sums of separate
letter tables, the record determines the difference between the
two outputs. Their entropies thus differ by \(o(\log N)\), regardless
of the magnitude of an individual table entry. Parameters controlling
the number of columns and alphabet sizes must be fixed before this
argument is used.

## 3. A partition expanding every colour

First suppose all \(T_i\le B\) for a fixed \(B\). Take floors of
every table entry and of the constant. The integer discrepancy in (1)
now has only \(N^{o(1)}\) possible values; fix one most frequent
value and absorb it into the constant. Thus on a still full-exponent
\(U\) we have exact integer addition. Write \(Z_i\) for independent
uniform digits, \(A_i=a_i(Z_i)\) using these integer tables, and
\(W=\sum_i A_i\). Section 2 applied to membership in \(U\) gives
\[
                  H(W)\ge(1-o(1))\log N.
\]
For **every fixed** \(L\), let \(S_E=\sum_{i\in E}\sum_{j=1}^L A_{ij}\)
with independent copies. Then
\[
       H(S_E)\le H(S_{\rm all})\le (C+o(1))\log N.                     \tag{4}
\]
The first inequality is by independent addition. For the second,
condition on the \(L\) words all in \(U\); there the sum lies in a
translate of \([-LN^C,LN^C]\). Apply §2 again. In particular the
constant multiplying \(\log N\) in (4) need not grow with \(L\).

**Claim.** Given \(\eta>0\) small, there are disjoint sets of axes
\(E_1,\ldots,E_d\) and a fixed \(t\) such that for every colour \(b\),
\[
        H\left(\sum_{i\in E_b}\sum_{j=1}^t A_{ij}\right)
                              \ge(1-\eta)\log N.                      \tag{5}
\]
The number of summands, though possibly very large, is independent
of the number of axes.

Choose \(p\in[1/(4d),1/(2d)]\), and independently assign each axis
to one of \(d\) colours with probabilities \(p\) each, leaving it
unassigned with the remaining probability. For a given colour \(E\),
let \(h(E)=H(S_E)\). Differentiating its Bernoulli expectation gives
\[
   \frac{d}{dp}\mathbb E_p h(E)
       =\sum_i \mathbb E_p\big[h(E\cup\{i\})-h(E\setminus\{i\})\big].
\]
All increments are nonnegative. Integrate over the indicated interval,
sum over the \(d\) colours and use (4). For any prescribed fixed
\(\xi>0\), we may choose a threshold \(K=K(C,d,\xi)\), **independent
of \(L\)**, and obtain a colouring with at most \(\xi\log N\) bad
pairs (colour, axis), where a missing axis is bad if
\[
             H\left(S_E+\textstyle\sum_{j=1}^L A_{ij}\right)
                            -H(S_E)> K .                              \tag{6}
\]
Indeed the average sum of all increments is at most
\(4d^2(C+1)\log N\) eventually. We use this argument with \(L\)
chosen after \(K\).

For probability laws write \({\rm ov}(\mu,\nu)=\sum_x\min(\mu(x),\nu(x))\).
For every nonbad axis and any two letters with table difference \(v\),
the law \(\mu\) of \(S_E\) satisfies
\[
         {\rm ov}(\mu,\mu(\cdot-jv))\ge c_L>0
                     \quad\text{for some }1\le j\le L,                \tag{7}
\]
where constants can also depend on \(B\). For \(v=0\) this is
automatic, and for an included axis, expose one letter: the two
components of the mixture already give overlap at least \(1/B\).

For a missing nonbad axis, reveal for each of its \(L\) independent
letters whether it is in the selected pair, and its actual value if
not. Conditional on these data its sum is a constant plus \(vJ\)
where \(J\) is binomial with parameters \(m,1/2\). With probability
at least \(3/4\), \(m\ge L/B\) for large fixed \(L\), since the pair
probability is at least \(2/B\). By concavity the mean conditional
entropy increment is at most \(K\), and each is nonnegative. Choose
data with \(m\ge L/B\) and increment \(\le2K\). For \(Y=S_E+vJ\),
\[
          H(J\mid Y)=H(J)-[H(Y)-H(S_E)]\ge H(J)-2K .
\]
The maximum binomial mass is \(O(m^{-1/2})\), so we take \(L\)
large enough to make the last expression at least \(2\). If \(e_0\)
is the probability that a most-likely decoder of \(J\) from \(Y\)
errs, separating errors gives
\(H(J\mid Y)\le\log 2+ e_0\log(L+1)\). At each \(Y=y\) the total
nonwinning joint mass is at most the sum over pairs of the smaller
of their two joint masses. Summing, one pair has overlap
\(\gg 1/((L+1)^2\log(L+1))\), and removing the prior probabilities
can only increase it. This proves (7).

Let \(q={\rm lcm}(1,\ldots,L)\). For any prescribed fixed \(\rho>0\)
we may take a fixed \(\ell\) so large that the sum \(S\) of \(\ell\)
independent copies of \(S_E\) has law within total variation \(\rho\)
of its translate by \(qv\), simultaneously for all nonbad letters.
In fact, if overlap with a translate by \(jv\) is \(c\), put
\(\tau(x)=\min(\mu(x),\mu(x+jv))\). The submeasure
\((\tau(x)+\tau(x-jv))/2\) has mass \(c\) and is bounded by \(\mu\).
This splits off with probability \(c\) an independent fair step of
size \(jv\) on a random base. With probability \(1-o_\ell(1)\) at
least \(c\ell/2\) such steps occur. Condition on their positions
and bases and all other summands. Unimodality and the maximum mass
bound give distance \(O((c\ell)^{-1/2})\) for one step; multiply by
at most \(q\) by the triangle inequality and use (7).

Now add \(qW\) independently to \(S\), one axis at a time. Each
nonbad axis costs at most \(B\rho\log B\) in entropy: the conditional
output laws for its letters have pairwise distance at most \(\rho\)
even after any previous additions, so they share a common submeasure
of mass at least \(1-B\rho\), by comparison to one of them. Reveal
the common-versus-remainder flag independently of the letter, giving
the claimed mutual information bound. A bad axis costs at most
\(\log B\). Since there are at most \(\log_2 N\) axes and nonzero
integer dilation preserves entropy,
\[
     (1-o(1))\log N\le H(qW)\le H(S+qW)
         \le H(S)+(\xi+B\rho/\log 2)(\log B)\log N .
\]
Choose \(\xi,\rho\) small enough and take \(t=L\ell\). This proves
(5) for each of the disjoint colours with the same parameters.

## 4. A genuine grid, not a product on invented points

Draw \(2t\) independent uniform block words for each colour \(b\),
denoted \(Z_{bj}^\pm\), \(1\le j\le t\), and one independent common
word for all unused axes. A block value \(w_b\) is the sum of its
letter tables. Put
\[
                 h_b=\sum_{j=1}^t
                   \big(w_b(Z_{bj}^+)-w_b(Z_{bj}^-)\big).
\]
By (5) and independence, each \(H(h_b)\ge(1-\eta)\log N\) and
their joint entropy is at least \(d(1-\eta)\log N\).

The event that **every** one of the \((2t)^d\) cross words is in
\(U\) has probability at least \((|U|/N)^{(2t)^d}=N^{-o(1)}\).
Indeed duplicate one block into \(2t\) independent copies; the
probability for all constraints is the mean \(2t\)-th power of the
conditional prior probability given the other blocks. Iterate Jensen
over the blocks. No independence of the resulting constraints is used.

Nor can any event \(h_b=0\) have probability \(N^{-o(1)}\), even
on a subsequence: by §2 the conditional entropy would then still be
at least \((1-\eta-o(1))\log N\). Thus we can condition on this full
grid with all \(h_b\ne0\), still at cost \(o(\log N)\) in joint
entropy. The number of different resulting tuples is at least
\(N^{d(1-\eta)-o(1)}\).

For each choice of indices \(j_1,\ldots,j_d\), form the alternating
sum of the \(2^d\) actual corner readings. The lower powers vanish
and the \(d\)-th power gives exactly
\[
      d!\prod_{b=1}^d (w_b(Z_{b j_b}^+)-w_b(Z_{b j_b}^-)).
\]
Summing these \(t^d\) identities lands \(d!\prod_b h_b\) in
\(D_{2^{d-1}t^d}(X)\). Every summand of \(h_b\) is a difference of
two actual readings, holding the other blocks fixed. Hence
\(|h_b|\le 2tN^C\), even if the original tables were of unbounded
height. The fixed-order divisor bound, allowing signs, costs only
\(N^{o(1)}\) preimages per nonzero product. Taking \(\eta\) small
proves (2) for bounded alphabets.

## 5. Unbounded linear radices and consequences

Here is the uniformity detail for general side lengths. On any
counterexample sequence take a subsequence on which the fraction
of log-volume contributed by each fixed alphabet size converges.
Choose \(B\ge B_0\) so large that the sum of limiting weights at
finite sizes \(>B\) is below a prescribed small \(\lambda>0\).
By diagonal choice some \(B_N\to\infty\) has the total weight for
\(B<T_i\le B_N\) at most \(2\lambda\). Freeze these middle digits
at a choice preserving at least the original relative density.
For \(T_i>B_N\) pad the alphabet to the next power of two and expand
it in binary. There are \(o(\log N)\) such axes, so this padding
costs \(N^{o(1)}\) in density, and the affine table on each such
axis remains additive in the new digits. No new word is declared
true. The new volume \(N'\) satisfies
\[
                  N^{1-2\lambda}\le N'\le N^{1+o(1)}
\]
and the new density is still \(N'^{-o(1)}\). Apply the bounded result
with this \(B\) and, say, twice the height exponent, choosing
\(\lambda\) and its exponent loss sufficiently small to give (2)
in the original scale. If there were no uniform fixed order and
fixed small allowable density and error exponents for a given target
loss, we could choose failures at orders tending to infinity and
density and error exponents tending to zero. The subsequence just
used then contradicts the nesting of \(D_k\).

For the **positive** fibre assertion use
[the Ruzsa transfer, §5](original-full-digit-vertical-pairs.md)
with the first \(d-1\) coordinates as base: translate \(G(X)\) to
\(Z\ni0\), with lower projection \(Z_0\). For (2) at order \(k\)
and loss \(\epsilon/3\), pick \(l\) from a bounded list for which
\[
 |2(l+k)Z|/|lZ|,\quad |2(l+k)Z_0|/|lZ_0|\ \le N^{\epsilon/4}.
\]
Iterate \(l\mapsto 2(l+k)\) to obtain this by polynomial height.
For \(a=l+k\), translating the vertical set by lower representatives
gives \(|aZ-aZ|\ge |lZ_0|\,|D_k|\), while Ruzsa's triangle inequality
gives \(|aZ-aZ|\le |2aZ|^2/|aZ|\le N^{\epsilon/4}|2aZ|\).
Divide by \(|2aZ_0|\) to conclude and pad the order if necessary.

All claims on full-exponent subsets persist verbatim since (1) does.
Thus (3) and the analogous degree-\(d\) projected bound follow by
[the projected high-set equivalence, §§1–3](original-projected-high-vertical-equivalence.md);
a nonzero integral leading coefficient preserves Haar measure, and
lower coefficients are absorbed. Section 4 there also gives a
fixed-order relative collision bound. For the scalar eighth moment,
(3) with fixed small amplitude loss \(\nu>0\) and measure exponent
\(-3+1/2\) follows by the subsequence criterion. Below that cut use
\(|F|^4\le N^{4-4\nu}\) and \(T_4\le N^{2+o(1)}\) by the usual
fixed cubic difference divisor bound. This gives the claimed
fixed saving from six.

## 6. Sharpness and remaining test

Binary place values on the full cube give the whole integer interval
up to translation. Thus \(O_{k,d}(N^d)\) is sharp as an upper limit
on a universal lower bound in (2), and Cauchy gives true \(T_8\gg N^5\)
for the cubic on these inputs. The [finite controls](../experiments/original_product_entropy.py)
test dense thinning, nonproper digit readouts, the true-grid
identities, a carry restriction and the interval calibration. They
do not simulate the very large fixed orders in the proof.

No argument here forces a full-exponent part of an arbitrary sparse
counterexample to have a chart of volume \(N^{1+o(1)}\). A concrete
next test is to replace the separate-letter readout in (1) by a sum of
tables of overlapping bounded sets of letters. The edit argument is
then not enough by itself: it is necessary also to control cross
terms in the alternating identities or to supply an appropriate
subchart. No claim on arbitrary such interactions, or on general
middle amplitudes, is used above.
