# An a priori polylogarithmic test list inside an arbitrarily positioned short horizontal window

The [true short-window theorem](https://github.com/Su-long-ai/math/blob/61158f405e02d3c2cde1f9462133d9a1dc42a42a/notes/support-low-excess-short-horizontal-window.md) treats **all** integers in a window of length \(Q^{1/2+\eta}\). The list of actual test **values**, not of prime names, can instead be reduced to a polylogarithm, chosen *without knowing the input set, the old level, the weights, or the old prime*. This applies even at a polynomial prime scale \(Q=n^\sigma\), for arbitrary fixed positive excess. It is not a claim about any specific singleton, small-order signed lower or a universal short list of the marking primes.

Fix \(0<\eta<1/2\) and \(Q=n^\sigma\) with \(\sigma>0\) fixed and sufficiently small relative to the hard width exponent. Let \(M\le n^C\), and prescribe any integer interval \(\mathcal I=H_0+[1,W]\) of polynomial height, \(W=\lfloor Q^{1/2+\eta}\rfloor\); in particular it can be specified wholly above the real horizontal range. There exists a single subset
\[
 \mathcal H\subseteq \mathcal I,\qquad
 |\mathcal H|=K=\lceil(\log(2M))^{10}\rceil
\]
depending only on these numerical inputs. For every original positive comparable-weight hard roster of width \(U\ge n^{1+\delta_0}\), \(3\sigma<\delta_0\), at exact \(t\ne0\) (and any already attached native \(p\mid t\)), the conclusion below holds simultaneously for this same \(\mathcal H\). For each fixed \(\epsilon>0\), for all but \(o(Q/\log Q)\) primes \(q\in[Q,2Q]\) for that roster, the normalized original row-pair mass of
\[
 j,k,r,s,\Delta j,\Delta k\ne0\bmod q,\qquad
 H=\frac{\Delta G\,\Delta(jk)}{\Delta j\,\Delta k}\in
  \mathcal H_q:=\{h\bmod q:h\in\mathcal H,\ q\nmid h\}
\]
is at least \((1-\epsilon)|\mathcal H_q|(q-2)(q-3)/(q(q-1)^2)\). The negligible family of bad primes may depend on the true roster; the **value list does not**. Excluding \(q\mid t\) costs only \(O(1)\) polynomial-scale bank primes per level. Here, as usual, exact nonzero chords on the one-sign tail and polynomial height are required; no arbitrary prior pair-dependent cut is imported.

## Construct the common menu before any physical data

For each bank prime and all dual frequencies, let \(\lambda_{q,h}(\xi,\chi,\psi)\) denote the eigenvalue of the individual Cayley horizontal graph. Use value zero for the entire term if the integer \(h\) is zero mod \(q\). The [single-test complete-spectrum lemma](https://github.com/Su-long-ai/math/blob/d6767f4e7a0289df80d31132691378d5e7f63835/notes/support-fixed-horizontal-cayley-spectrum.md) gives \(|\lambda_{q,h}|\le11q\) on **every nonconstant frequency** (the constant degree is larger and treated exactly). On the general mixed modes, i.e. \(\xi\ne0,(\chi,\psi)\ne(1,1)\), the [interval calculation, §1](https://github.com/Su-long-ai/math/blob/61158f405e02d3c2cde1f9462133d9a1dc42a42a/notes/support-low-excess-short-horizontal-window.md) bounds
\[
 \left|\frac1W\sum_{h\in\mathcal I}\lambda_{q,h}\right|
 \ll q^{3/2}\log q/W.
\]
For \(\xi=0\) all modes other than the three \(j,k,jk\) marginal families and the constant have individual eigenvalue \(O(1)\); the remaining additive marginal is \(G\). All four nonconstant marginal families are bounded by \(O(q)\) per value.

Sample \(K\) independent uniform integers from the **prescribed** window. Applying bounded-variable exponential concentration to real and imaginary parts and taking a union bound over \(O(Q^4)\) prime/frequency choices, with probability \(1-o(1)\) all general-mode sums differ from their means by \(O(q\sqrt{K\log Q})\). For instance the centered real and imaginary summands are bounded by \(22q\); the usual moment-generating-function bound gives failure probability at most \(4\exp(-c s^2/(Kq^2))\) at deviation \(s\). Distinctness of all sampled integers fails with probability at most \(K^2/W=o(1)\). Fix one successful distinct list; it can equivalently be defined as the lexicographically first list meeting the stated numerical spectral bounds. There is no retrospective search over \(A\). Its uniform general-mode bound is
\[
 \Lambda\ll q\sqrt{K\log Q}+Kq^{3/2}\log q/W
       \ll q\sqrt{K\log Q}
\]
for polynomial \(Q\). The last inequality uses the fixed positive \(\eta\). The degree of the union is exactly \(|\mathcal H_q|(q-2)(q-3)\), with \(|\mathcal H_q|\ge K-1\): the window is shorter than \(q\), and zero is not silently added to the graph.

## Why a small menu still controls real original rows

For an arbitrary nonnegative measure \(a\) on \(\Gamma=\mathbb F_q^+\times(\mathbb F_q^\times)^2\), the Plancherel bound in the interval proof holds unchanged, now with the new \(\Lambda\):
\[
 |\mathcal E_{\mathcal H_q}(a)-d_q(\sum a)^2|
 \ll (K/q)\sum_{\ell=j,k,jk,G}\|\ell_*a\|_2^2+
          q\sqrt{K\log Q}\,\|a\|_2^2,\qquad
 d_q=\frac{|\mathcal H_q|(q-2)(q-3)}{q(q-1)^2}.
\]
The marginal factor is \(K/q\), not \(Kq\), because each corresponding ambient fibre has cardinality \(\asymp q^2\). For a true roster the nonunit mass and these four marginal collision probabilities tend to zero on average over its own prime bank: a fixed exact integer marginal has at most \(Ln\) physical row lifts, while any two different polynomial-height marginal values agree at only \(O(1)\) bank primes. This works before any target is selected and survives bounding a light submeasure by its original nonnegative measure.

On a good prime where the claimed lower fails, repeat the light/large-atom argument: light nodes of weight at most
\[
 a_q=c_\epsilon\sqrt{K/\log Q}\,/q^2
\]
cannot comprise nearly all the mass, since their generic spectral error would be \(O(c_\epsilon K/q)\) and their marginal error is arbitrarily small compared with \(K/q\). Thus a fixed \(\epsilon\)-dependent positive physical mass sits in at most
\[
 B_0\ll_\epsilon Q^2\sqrt{\log Q/K}
\]
residue triples. The same real roster, sampled \(O_\epsilon(B_0)\) times, hits a fixed positive portion of true targets at a fixed positive fraction of all failing good primes by the elementary occupancy bound in the interval proof. Interpolate on the **same sample** in all three two-coordinate projections \(jk\) (the ordered coordinate pair \(j,k\), not their product), \(j,G\), and \(k,G\). Each interpolant has degree
\[
 D\ll_\epsilon Q(\log Q/K)^{1/4}=o(Q/\log M)
\]
and logarithmic coefficient height \(O(D\log M)\). If there are \(\gg_\epsilon D\log M/\log Q\) failing good primes then all three exact integer evaluations vanish on that positive target stock. Their common zero set has no hypersurface component, since a common irreducible factor would be independent of each of the three variables. The exact map from a true fixed-\(t\) quadruple to its triple has finite fibres on \(jk\ne0\). The resulting curves and isolated points in the four original physical coordinates have total degree \(O(D^3)\) by Bézout, and contain at most \(O(D^3 n)=o(U/L)\) true rows (use a nonconstant root coordinate per curve). Contradiction. Since \(D\log M/Q=o(1)\), the count of failing primes is negligible. This is why \(K\) must dominate a sufficient power of \(\log M\) in this proof; concentration at fixed \(K=1\) does not give the requisite interpolation scale.

## What this does and does not pay

Sum over the original positive roster weights, then over the bank: total true marked mass \(\gg BK/\log Q\) with \(B=\sum U^2\). On an out-of-range preassigned interval every hit \(q\) divides a **nonzero** polynomial-height numerator \(H-h\), so one true pair has only \(O_{C,\sigma}(1)\) candidate primes *per value*; one bank prime in turn represents at most one value. Fully physically repeated-root pairs cost \(Ln\) per source and slot; at hard widths \(3\sigma<\delta_0\) they are negligible compared with \(K/q\). Thus a full-exponent stock has many distinct true prime marks in a single data-independent polylogarithmic alphabet of physical phase values. Counting fixed-length sublists gives, for any fixed \(m\), one common tuple of \(m\) distinct \(h_i\)'s and original stock \(B/L\) with compatible distinct primes; \(m\) can be taken to cross the rational height in the CRT receiver. These chosen \(h_i\)'s may depend on the data, unlike the encompassing list. The primes themselves still range over a polynomial-sized bank, are not visible before both rows, and have no global price from this argument. The mass guaranteed has the ordinary uniform order, not a bias at a preassigned nonprincipal character. The unrestricted eighth moment is open.
