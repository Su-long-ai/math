# Global original-weight Haar upper for the literal full \((H,V)\) word

This is the matched splice of the [actual native curvature-pair sieve](https://github.com/Su-long-ai/math/blob/a7e919cef31da63eb3a85d2c44ddf7206ae3ac7a/notes/support-native-curvature-pair-small-prime-sieve.md) and the [full two-curvature Gram](https://github.com/Su-long-ai/math/blob/f74128dae0fb869bad77d1105d0bfcfc0f267b44/notes/support-full-v-two-curvature-atom-gram.md). It uses the same prime, true four-root rows, and exact-level original weights in both inputs. The measured prime is typical and need not divide the carry. No signed lower follows.

## Statement

Let \(A\subset[1,M]\), \(n=|A|\), and work in the fixed cubic one-sign setup of the sieve, with \(M\le n^C\). Write
\[
 \mathcal R_t=\{(x,y;u,v)\in A^4:f(x)-f(y)-f(u)+f(v)=t\},
 \qquad B_t=|\mathcal R_t|,\qquad T=\sum_t B_t^2 .
\]
Here \(f\) is in the same integral depressed coordinates as the input notes. The linear change of raw coordinates and fixed integer scaling of scores for a fixed original cubic only omit finitely many primes; they do not change the exact-level partition or real row weights. Assume \(T\ge n^{5+\delta}\) for fixed \(\delta>0\). Let \(\mathcal P\) be the primes in a dyad of size \(Q\asymp n^\beta\), with sufficiently small fixed \(\beta>0\) depending on \(\delta,C,f\).

For a given \(p\in\mathcal P\), use the literal unreversed \(H(E,F)\), the **whole** checkerboard \(V(E,F)\) (with the original vertical factors), and their genuine live chart from the Gram input. In particular \(H=(g-G)(rs-JK)/((r-J)(s-K))\), and zero of the numerator of \(H\) is **not** deleted for being zero. Both \(g=G\) and \(rs=JK\) are included as in that input. For any fixed nonprincipal character \(\chi\) of this very field, define
\[
 Z_{p,\chi}(\xi)=\frac1T\sum_{t}\sum_{E,F\in\mathcal R_t}
  u_{t,p}(E)v_{t,p}(F)\,1_{\rm live}(E,F)
  e_p\bigl(\xi[H(E,F)+a_{t,p}(E)+b_{t,p}(F)]\bigr)\chi(V(E,F)).
\]
The two unary amplitude functions are bounded by one, and the two unary additive gauges are arbitrary. They, and \(\chi\), may be chosen after \(p\), but are fixed across the \(\xi\)-average. The same allowed bounded-degree nonvanishing filters as in the Gram input may be kept; the conclusion does not authorize arbitrary coupled real pair masks.

There exists \(c>0\) such that, outside an \(O(n^{-c})\) proportion of \(\mathcal P\),
\[
          \frac1p\sum_{\xi\in\mathbf F_p}|Z_{p,\chi}(\xi)|^2
                   \ll n^{-c}. \tag{1}
\]
The exceptional prime selection uses only the original positive raw measures and works uniformly for all the displayed weights, gauges, and nonprincipal characters. Both the test and \(T\) are the original product normalization: (1) is not a bound relative to the possibly small mass of a late pair selection. If the original definition already omits \(t=0\), the same proof works with that omission.

## Exact mass and exponent ledger

Use \(L=M^{o(1)}\); exponents below have fixed slack. The shallow levels \(B_t<n^{1+\delta/2}\) have total product mass \(\le n^{1+\delta/2}\sum B_t=n^{5+\delta/2}\). The nonshallow \(t=0\) contribution is \(O(Ln^4)\) by the binary collision bound (trivial exact score fibres cost only bounded multiplicity). A row with an exact zero gap has, at nonzero \(t\), at most \(O(Ln)\) possibilities: the other chord has specified nonzero integer score and the zero chord supplies one free root. Such rows are therefore sparse within every remaining level even before modular gap tests.

Fix \(0<\eta<1/2\). On a remaining level put the original mass \(1/B_t\) on each true row. The sieve yields some \(\zeta>0\) (uniform in the level) so that the prime average of the mass of hot \(\mathcal K\)-cells is \(O(n^{-\zeta})\), where
\[
          \mathcal K=(G/J^2,(G-t)/K^2),\qquad
          \text{hot threshold } \asymp p^{-2+\eta}.
\]
Indeed its proof excludes simultaneously a bad-prime fraction and a hot-row fraction both \(n^{-\zeta}\); otherwise the characteristic sample forces a true polynomial curve cover of too many rows. Nonzero gaps failing at a bank prime cost an additional \(O((\log Q)/Q)\) average per row, by the divisor budget. Include these, and exact zero gaps if not already omitted, in the row deletion. Call its mass \(d_{t,p}\), still measured in the **original** \(1/B_t\) probability. Discarding a deleted row on either shore changes the conditional sum by at most \(2d_{t,p}\), for every \(\xi\), since the integrand is bounded by one.

Averaging the deletions in \(p\) with the true weights \(B_t^2/T\), and using Markov in the common prime only, shows
\[
 D_p=\sum_{\text{remaining }t}\frac{B_t^2}{T}d_{t,p}
      \ll n^{-\zeta'/2}
 \quad\text{outside }O(n^{-\zeta'/2})\text{ of the bank},
\]
where \(\zeta'>0\) absorbs the gap cost. There is no union bound over the levels, primes chosen from a record, or division by the surviving live pair mass.

On both retained shores take \(\alpha=u/B_t,\ \beta'=v/B_t\) and zero outside the retained rows. Their absolute masses are at most one and their **absolute** curvature atoms are \(\ll p^{-2+\eta}\). These atomic bounds are in the original mass even if an amplitude is supported on a small set. For clarity, if the Gram is stated for unit absolute total masses and these two masses are \(a,b\le1\), apply it with caps \(e_\alpha/a,e_\beta/b\), then multiply the square by \(a^2b^2\). This gives
\[
  \mathbb E_\xi |Z^{\rm kept}_{p,t,\chi}(\xi)|^2
  \ll a^2b\,p^{3/2}e_\beta+ab\,p^3e_\alpha e_\beta
  \ll p^{-1/2+\eta}+p^{-1+2\eta}.
\]
A zero mass is trivial. The two row weights were never allowed to depend on each other. In particular, the vertical factors may be restored because each is unary and included with its original phase; the intershore cofactors and denominators are kept together in the Gram, not separated by multiplying independent estimates.

The exact sum over \(t\) uses Jensen with \(B_t^2/T\) (total at most one on retained levels):
\[
 \mathbb E_\xi\left|\sum_t\frac{B_t^2}{T} Z^{\rm kept}_{p,t,\chi}(\xi)\right|^2
 \le\sum_t\frac{B_t^2}{T}
        \mathbb E_\xi |Z^{\rm kept}_{p,t,\chi}(\xi)|^2 .
\]
The discarded original levels and rows change the whole sum, pointwise, by at most \(O(n^{-\delta/2}+Ln^4/T+D_p)\). This proves (1), with a fixed smaller \(c\). In particular the upper also holds for a normalized absolute average over \(\xi\), with a possibly smaller power. The identities and masks are independently exercised by the [rank/curvature fixture](https://github.com/Su-long-ai/math/blob/a7e919cef31da63eb3a85d2c44ddf7206ae3ac7a/experiments/check_support_old_t_dual_curvature_ports.js) and the [literal full-word fixture](https://github.com/Su-long-ai/math/blob/ca57b3d79a5bad343dbf0d03af93535a7e491f64/experiments/check_support_two_curvature_full_v_gram.js).

## Remaining interface

This is an actual upper at a typical independent **small common** prime for the full literal two-port word, including both zero-\(H\) axes. It is neither a pointwise arbitrary-\(\xi\) bound nor a cap at an old prime sampled conditional on \(p\mid t\). Markov does not allow replacing the common prime law by \(p\mid t\), an adaptive chosen prime, or the laws of separate private prime packets. A proof still needs a competing sufficiently large signed lower in this same measuring law and the same product weights (or a genuinely different global pricing argument). None of the curvature sieve or Gram, separately or together, supplies it.
