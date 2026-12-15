# Genuine Fermat-quotient supply at the exact polylog cutoff

2026-12-15 UTC · **A proved ordinary-prime supply, not a
weighted energy receiver.**

For a prime \(p\) and \(p\nmid a\), put \(F_p(a)=
(a^{p-1}-1)/p\bmod p\). There are absolute \(c_0,c_1>0\)
such that all but at most
\[
             O(Q\exp(-c_1\log Q/\log\log Q))
\]
primes \(p\in(Q/\sqrt2,Q]\) have \(\ge
c_0\log Q/\log\log Q\) distinct \(F_p(\ell)\) on the
genuine primes \(\ell\le(\log(Q/\sqrt2))^{3/2}\).
In particular almost every prime has a genuine prime
generator outside the Teichmüller subgroup at the exact
cutoff \(y=(\log p)^{3/2}\). This is an endpoint modification
of the graph approach in [Shteinikov (2012), pp. 118–122](https://www.mathnet.ru/eng/mzm9484),
whose stated smallest nonzero bound uses \(3/2+\varepsilon\).
The needed graph estimate and changed arithmetic supply
are both derived here. This statement is not a claim of
prime-square residue equidistribution or of novelty
relative to all other literature.

## 1. True exact-cardinality supply

Write \(L=\log Q,\ l=\log L\), and use \(x=Q^3/10\),
\(y=(\log(Q/\sqrt2))^{3/2}\). Let
\(k=\lfloor\log x/(\log y-1/2)\rfloor\) and
\(B=\pi(y)\). Select \(k\) distinct primes uniformly from
the genuine palette \(\ell\le y\). Their population mean
of \(\log(y/\ell)\) is at least \(0.8\) for sufficiently
large \(Q\), by the prime number theorem: even its
truncation at 2 has mean
\(\int_0^2\pi(ye^{-s})/\pi(y)\,ds\to1-e^{-2}>0.8\).
The total log product has variance \(O(k(\log y)^2)\)
by sampling without replacement. Its mean is at most
\(k(\log y-0.8)\). Since \(k\gg(\log y)^2\),
the probability of exceeding \(k(\log y-1/2)\le\log x\)
is \(o(1)\) by Chebyshev. Different subsets give different
true squarefree products.

The prime number theorem and Stirling give
\(B/k=(1/3+o(1))\sqrt L\) and
\(k=(2L/l)(1+1/(3l)+O(l^{-2}))\). Thus the number \(N\)
of these actual products at most \(x\) satisfies
\[
        \log N\ge L+
          (7/3-2\log3+o(1))L/l .
\]
The positive second-order term is essential; the leading
\(Q^{1+o(1)}\) count cannot give the endpoint.

## 2. A coset-count lemma on actual primes

Let \(S\subset[1,x]\) have \(N\) genuine integers, all
units at each bad prime \(p\in(Q/\sqrt2,Q]\), and suppose
each image modulo \(p^2\) lies in a union \(U_p\) of at
most \(K\le Q\) multiplicative cosets of
\(\Gamma_p=\ker F_p\). Assume \(N\gg KQ(\log Q)^5\).
Then the number \(b\) of these primes satisfies
\[
      b\ll1+\left(xK^2(\log Q)^4/N\right)^{1/2}.
\]
The coset sets at the different primes can be unrelated.

For any two bad primes \(p_i,p_j\), the Chinese remainder
map of \(S\) to actual pairs of residues modulo \(p_i^2,p_j^2\)
is injective since \(x<p_i^2p_j^2\). Consider this graph
with \(N\) edges and at most \(KQ\) vertices per side.
Dyadize the original two endpoint degrees and take a block
of \(\gg N/(\log Q)^2\) edges. If the two maximum dyadic
degrees are \(d_i,d_j\) with \(d_j\ge d_i\), the number of
right vertices is at most \(2N/d_j\) and the maximum left
degree in the block is at most \(d_i\). Cauchy and removal
of identical edge pairs give \(\gg Nd_j/(\log Q)^4\) ordered
pairs in common right fibres. The loss from the diagonal
is harmless since \(d_j\gg N/(KQ(\log Q)^2)\gg(\log Q)^2\).

Their positive physical differences are \(m p_j^2\) with
\(1\le m\le Z=\lfloor2x/Q^2\rfloor<Q/4\). For each fixed
\(m\), each ordered pair of left residues is realized at
most \(d_i\) times, from its first left residue. Let
\(D_p(u)\) count ordered pairs in \(U_p^2\) with difference
\(u\bmod p^2\). It follows that
\(\sum_{m\le Z}D_{p_i}(m p_j^2)\gg N/(\log Q)^4\).
Orient this edge as \(i\to j\); use the opposite orientation
when \(d_i>d_j\).

Some \(p_i\) has at least \((b-1)/2\) outneighbors.
For these primes \(p_j\), the cosets \(p_j^2\Gamma_{p_i}\)
have at least \(\gg(b-1)^2/Q\) distinct values. Indeed
ordered nontrivial ratios \(p_j/p_s\bmod p_i^2\) are
distinct: the cross-products are between \(Q^2/2\) and
\(Q^2\), their difference has absolute value \(<p_i^2\),
and prime factorization fixes the ordered pair on equality.
Only \(p_i-1\) ratios fit into \(\Gamma_{p_i}\), and
squaring is invertible on the quotient of order \(p_i\).
Now Cauchy gives the claimed coset count.
For each \(m\le Z<p_i\), the corresponding multiplied
cosets stay distinct. Because \(U_p\) is invariant under
\(\Gamma_p\) multiplication, \(D_p\) is constant on unit
cosets and \(\sum_{\rm unit\ cosets}D_p\le
|U_p|^2/(p-1)\le K^2p\). The total over one outneighbor
per distinct coset is consequently at most \(Z K^2Q\).
Combining with the edge lower proves the lemma.

## 3. Apply to the exact products, not to a model

If the original prime palette has at most \(r\) different
Fermat-quotient values, the exact \(k\)-fold products use
at most \(K=\binom{k+r-1}{r-1}\) cosets, since \(F_p\)
adds under multiplication. Take \(r=c_0 L/l\) with \(c_0\)
sufficiently small, so \(\log K\) is at most one fourth of
the positive supply margin between \(\log N\) and \(L\).
The coset lemma gives the stated exceptional bound.

One may even let a bad prime retain an individual palette
of at least \((1-\varepsilon)\pi(y)\) original primes for
sufficiently small absolute \(\varepsilon>0\).
For each pair of bad primes replace \(S\) in its pair graph
by the products from the intersection of the two palettes.
That intersection omits at most \(2\varepsilon B\) primes.
Its population mean of the nonnegative
\(\log(y/\ell)\), truncated at 2, falls by at most
\(4\varepsilon/(1-2\varepsilon)\); choose \(\varepsilon\)
so that it still exceeds \(1/2\) by a fixed margin.
The additional binomial entropy loss is at most
\((-2\log(1-2\varepsilon)+o(1))L/l\), strictly less
than the prior margin for sufficiently small \(\varepsilon\).
Thus each graph edge still has the same uniform lower
bound with a smaller \(c>0\). For any fixed vertex its
larger union \(U_p\) remains valid for every edge, so
the coset summation does not assume a common palette.
This rules out concentration of almost all of the original
prime palette in too few exact wild values.

These counts are subpower in \(p\). They say nothing about
power-size torus coverage, concentration of the values in
arcs of fixed angular width, or cancellation after true
product-angle weighting. Those are separate requirements.


### Compatibility with fixed private color palettes

The same proof works for one fixed palette with
\(\#\mathcal P=(\alpha+o(1))y/\log y\), mean log deficiency
\(\ge a+c\) with fixed \(a<1,c>0\), and
\(y=C(\log Q)^{3/2}\), where
\[
   2\log(\alpha/3)+2+\tfrac43\log C+\tfrac23 a>0 .
\]
Indeed replace \(1/2\) by \(a\) in \(k\) and recompute the
same squarefree binomial coefficient. At \(p\asymp
X^\nu\), \(C=\nu^{-3/2}\). With \(a=.9,\alpha=1/4\),
this permits every fixed \(\nu\le .30\), including just
above the \(7/24\) primitive projection threshold.

This is compatible with the earlier **physical** private
palette reduction: uniformly color each genuine prime
into four classes. Except on probability \(\exp(-c' y/\log y)\),
all four colors have the appropriate proportions in a
fixed finite family of prime-scale bins, ensuring the
required log-deficiency means by a finite lower sum.
The expected retained fraction of a fixed squarefree,
pairwise disjoint top-prime equality inventory is
at least \(\exp(-O(\log X/\log\log X))\) by coloring
each participating prime exactly once. The extremely
rare bad palette configurations cannot exhaust that
expectation. Thus the palette can be fixed **before**
ordinary \(p\) selection and still carry a subpower
fraction of the original true words; the density-one
Fermat conclusion then applies to each of its four colors.
This only gives support in the wild quotient, not
power-scale Fourier flattening on the weighted stock.

[A parallel independent proof audit and exact graph-ledger replay](https://github.com/Su-long-ai/math/actions/runs/49635335631/job/152867315655)
check the pair CRT, short ratios and coset-difference
identity. The asymptotic statement follows from the
count and graph argument, not from finite samples.
