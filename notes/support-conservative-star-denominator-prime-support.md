# True conservative companion denominators: prime support and power-class rank

Use the actual fixed-gap star of [f4432434 §5](https://github.com/Su-long-ai/math/blob/f4432434/checkpoints/original-conservative-rational-companion-stars-and-pure-integer-projective-readings.md#a-single-postselected-polynomial-size-common-denominator-cannot-clear-a-deep-true-star), its genuine fixed row, old prime and real selected angles, private columns and within-\(L\) positive column weights. Write \(Y\) for its physical column set of size at least \(n^{1+\delta}/L\), and \(v>0\) for the exact reduced denominator of a column's canonical shift. Each specified \(v\) has at most \(Ln\) genuine columns by the same fixed-gap factorization. Also \(v\mid3A_0h\) for its genuine raw sum difference \(h\ne0\), so \(v\le X=C_fM=n^{2+o(1)}\) at critical height. This is the shift denominator, not the denominator of its cubic score.

## 1. One common denominator needs superlogarithmic prime support

Fix \(1<u<2/(2-\delta)\), and take \(1-1/u<\epsilon<\delta/2\). Suppose a postselected common \(D\) has at most \((\log n)^u\) distinct prime divisors above \((\log n)^u\). Include all smaller primes in its allowed support \(S\), of size \(O((\log n)^u)\). For every choice of \(S\), the positive integers up to \(X\) supported there number at most
\[
   X^\epsilon\prod_{\ell\in S}(1-\ell^{-\epsilon})^{-1}
       \le X^\epsilon\exp(O_\epsilon(|S|^{1-\epsilon}))
       =n^{2\epsilon+o(1)}.
\]
The middle bound follows by ordering the allowed primes and using \(\ell_j\ge j+1\). Each denominator dividing \(D\) is among these, so the normalized actual column weight cleared by \(D\) is at most \(n^{2\epsilon-\delta+o(1)}\), with no precondition on its own height or its prime exponents. Thus a \(D\) clearing a nonnegligible subpower share of the original physical star must have \(\gg(\log n)^u\) distinct prime factors **above** \((\log n)^u\), and \(\log D\gg(\log n)^u\log\log n\).

This exponent threshold is sharp for the abstract support-plus-height count: the products of \(j=\lfloor(2-o(1))\log n/(u\log\log n)\rfloor\) different primes in a dyadic window of size \((\log n)^u\) are all divisors of one squarefree integer and \(\le n^2\); their binomial count is \(n^{2(1-1/u)+o(1)}\). This is **not** a claim that actual companions attain that abstract bound.

## 2. Sampled private columns give a genuinely superpolynomial lcm

Let \(m=\lfloor(\log n)^u\rfloor\) and independently sample \(k=\lceil C m\rceil\) columns from the same weighted star. True privacy fails on \(O(Lk^2 n/Q)\) of these draws by the preceding companion/raw-overlap bounds, so conditioning on it costs at most a constant. For any one candidate support of at most \(m\) primes above \(m\), each draw has probability at most \(n^{2\epsilon-\delta+o(1)}\) to have its denominator supported there and on the fixed small primes. There are at most \(n^{(2+o(1))m}\) candidate supports (all their relevant primes are \(\le X\)). For sufficiently large fixed \(C\) a union bound proves the lcm of the actual \(k\) denominators contains more than \(m\) large prime factors with probability \(1-n^{-\gamma k}\) for some \(\gamma>0\).

For smaller slowly growing \(k\le c_0\log\log n\), we can lower-bound its bit length directly, with high probability, by \(\gg_\delta k\log n\). For any \(D\le n^{\delta k/4}\), factor its divisor bound at \(2^k\): above that threshold an exponent \(e\) contributes \(e+1\le2^e\le\ell^{e/k}\); the small-prime part contributes at most \((1+\log D/\log 2)^{2^k}\). Taking \(c_0\) sufficiently small gives \(\tau(D)\le n^{\delta/4+o(1)}\) uniformly, so an actual single column divides it with probability at most \(n^{-3\delta/4+o(1)}\). Union over these \(D\)'s gives \(n^{-\delta k/2+o(k)}\). Neither statement contradicts record-wise integerization for **fixed** \(k\) at height \(M^{O(k)}\).

## 3. Actual denominators span many genuine prime-power classes

Fix a prime integer \(\ell\) with \(2/\ell<\delta\), e.g. \(\ell=3\) if \(\delta>2/3\). A class in \(\mathbb Q^\times/\mathbb Q^{\times\ell}\) has at most \(X^{1/\ell}\) positive integer representatives up to \(X\), by the unique \(\ell\)-free part. After \(j\) actual columns are named, their denominator classes span at most \(\ell^j\) such classes. Therefore the conditional probability the next independent physical column lands in this span is
\[
                              L\ell^j n^{2/\ell-\delta+o(1)}.
\]
Take \(k=\lfloor c_1\log n\rfloor\) with \(c_1\log\ell<\delta-2/\ell\) fixed. With probability \(1-n^{-\gamma}\) the true, mutually private sampled columns yield \(k\) independent classes. No independence of their prime factors was assumed: only actual weighted column sampling and the prior fibre bound.

These classes remain independent over \(\mathbb Q(\zeta_\ell)\), since a rational product becoming an \(\ell\)th power there gives its \((\ell-1)\)st power as an \(\ell\)th power by norm, forcing its original rational class trivial. Thus the actual Kummer degree over that fixed field is \(\ell^k=n^{\Omega(1)}\). It does not give any fixed lower density of prescribed splitting profiles in an available fresh bank at those growing degrees. All claims concern canonical companion denominators, not a universal impossibility for non-companion integer constructions or an unconditional original eighth-moment bound.
