# Smooth two-tooth autocorrelation at genuine nonzero sidebands

**Proved:** there is a collective nonzero layer for a double book, with an exact short comb that sums the long quotient list. The layer is not the white floor from independently choosing one tooth in each lower class. **Open:** a signed lower in the old book after a useful source-adaptive probe, or a power-saving bound on the entire nonzero layer. This is not a scalar upper.

## 1. A genuinely smoothed true two-tooth kernel

Let \(G\ge0\) be a real trigonometric polynomial of Fourier height \(R\). Write \(m=\int G>0\), \(U=\int G^2\), \(C_*=U/m^2\), and \(\nu(H)=|\widehat G(H)|^2\). Thus \(\sum_H\nu(H)=U\) and \(0\le\nu(H)\le m^2\). For the original full book one takes \(G(v)=|F(v)|^2|F(v+d)|^2\) at the real \(d\) of interest, so \(U=H(d)\). The argument also applies to a smoothed genuine dyadic window of that product. In the latter case the Fourier coefficients include the actual level cutoff; they are not restricted to the unmasked original exact integer total.

Let \(D=PC\) with \(D>4R\). Fix any actual real center \(\theta\) and define weights on the literal \(D\) teeth, using \(e(s)=\exp(2\pi i s)\):
\[
     X_H(b)=\frac1C\sum_{\substack{a\bmod D\\a\equiv b\bmod P}}
            G(\theta+a/D)e(Ha/D),\qquad
     K_\phi(H)=\frac1P\sum_{b\bmod P}X_H(b+\phi)\overline{X_H(b)} .
\]
This is a two-tooth average, including two independent choices within the same coarse cell when \(\phi=0\). It is not the autocorrelation of a hard selector with one tooth per cell. With all Fourier transforms normalized by the finite group size, and \(k\) in centered representatives modulo \(P\),
\[
 \widehat X_H(k)= D^{-1}\sum_{a\bmod D}G(\theta+a/D)e((H-kC)a/D),
 \qquad
 K_\phi(H)=\sum_{k\bmod P}\nu(H-kC)e_P(k\phi).
 \tag{1}
\]
The second identity holds for \(|H|\le R\): the first character sum finds at most the true Fourier coefficient with index \(kC-H\), and never another alias because \(D>4R\). Reality removes the sign in the squared modulus. In particular (1) holds at every \(\theta\), for the same \(G\).

For comparison, if one chooses a single random tooth independently in each \(b\)-cell and calls its character \(\chi_H(b)\), then
\[
 \mathbb E|\widehat\chi_H(k)|^2
       =|\widehat{\mathbb E\chi_H}(k)|^2+
          P^{-2}\sum_b\left(\mathbb E|\chi_H(b)|^2-
                                  |\mathbb E\chi_H(b)|^2\right).
\]
The second summand is identical for all \(k\), and can account for an apparent nonzero total. There is no such floor in (1).

If a soft dyadic level of the original product is chosen with comparable true amplitudes \(V\) throughout, use \(G_0(v)=|F(v)|^2 |F(v+d)|^2\rho(v)\), \(0\le\rho\le1\). Then \(U/m^2\) is comparable, up to prescribed level losses, to \(V^8/U\). Positive Fejér convolution can approximate \(G_0\), its integral and squared integral sufficiently closely; the polynomial-height approximation and true-support tails are as in the [truncated bank](original-truncated-level-native-angle-bank.md). The calculation below is a spectral calculation on \(G\), not a claim that every nonzero \(k\) is itself an actual high real displacement.

## 2. Real nonzero inventory at every level

For an integer \(1\le C<C_*\), compare (1) in the actual weight \(\nu(H)\). Exact Cauchy on the residue classes of \(H\) gives
\[
 \mathcal R_C
 :=\sum_{\substack{H,H'\\H\ne H',\ H\equiv H'\pmod C}}\nu(H)\nu(H')
 =\sum_{b\bmod C}\left(\sum_{H\equiv b}\nu(H)\right)^2
      -\sum_H\nu(H)^2
 \ \ge\ U^2/C-m^2U .                                             \tag{2}
\]
If \(C\) is, say, between \(C_*/8\) and \(C_*/4\), then \(\mathcal R_C/m^2\ge 3U\). The bound is on the **true** two-tooth contribution, without selector variance. A separate prime \(q\) at any fixed positive polynomial scale can remove the \(k=(H-H')/C\) divisible by \(q\): averaging their weight over the dyad is at most \(O(\log q/q)\mathcal R_C\), with a fixed height-dependent constant, since \(k\ne0\) and only polynomial-height candidates occur. Markov keeps almost all this true two-book mass on \(k\not\equiv0\bmod q\). The same stock is used for every \(q\).

For the unmasked \(G=|F|^2|F_d|^2\) one has \(\widehat G(H)\) as an actual four-root lag sum, and \(\nu(H)\) as eight roots from two such lags, with equal lags and their real phases on the original \(d\). Equation (2) preserves these two exact books, and adds one further true integer equation \(H-H'=kC\) across them. It does not convert \(k\) to a first-book early parameter.

There is a stronger menu in the critical near-sixth low-fold model. Put \(S=f(A)\), \(Y=2S-2S\); any fixed fold has \(n^{2+o(1)}\) values and \(Y\) has at least \(n^{2-o(1)}\) by binary cubic pair energy. For \(d=0\), \(m\asymp n^{2+o(1)}\), \(U=n^{6-o(1)}\), so the dyad \(C\asymp C_*\) has exponent \(2+o(1)\). A typical prime \(C\) in the chosen dyad has \(|Y\bmod C|\ge n^{2-o(1)}\) by the [physical projection theorem](original-typical-prime-powers-by-physical-extrapolation.md), with \(C\le C_*/4\) as in (2). Adding one representative of each residue of \(Y\) to distinct elements of \((Y-Y)\cap C\mathbb Z\) gives distinct values in \(2Y-Y\), whence
\[
             |(Y-Y)\cap C\mathbb Z|=n^{o(1)} .
\]
Thus one **fixed nonzero integer** \(k\) accounts for \(U/n^{o(1)}\) of the normalized double-book mass. This is a statement about two unmasked exact books, not a small menu for the Fourier support of a truncated real level. For fixed four source roots in each book, writing \(H=W_P-W_Q\), \(H'=W_{P'}-W_{Q'}\) for the two pair-score differences gives \(W_Q-W_{Q'}=W_P-W_{P'}-kC\) exactly. The separate original true quartet totals then determine both complementary pair scores from one freely selected target pair score. The resulting trace bound still permits \(M^{o(1)}n^2\) double targets per double source; at the near-sixth scale this is not a saving.

## 3. Summing the long quotient list without absolute values

Take any finite row test \(S_j(\eta)=\sum_H s_j(H)e(-H\eta)\), where the extra small-prime frequency is \(j\bmod q\) and no other part of the test is changed when \(k\) varies within \(j\). Put \(I_G(\eta)=\int G(v)G(v+\eta)\,dv\), so its Fourier coefficients are \(\nu(H)\). The exact identity
\[
 \sum_{k\equiv j\bmod q}\sum_H s_j(H)\nu(H-kC)
       =\frac1{Cq}\sum_{a\bmod Cq}I_G(a/(Cq))
                              S_j(a/(Cq))e_q(ja)                  \tag{3}
\]
is ordinary finite character orthogonality. In particular it can use a receiver uniform in the **actual real extra retune** \(\eta\) without paying the number of quotients \(|k|\lesssim R/C\). It leaves the full sum over the \(q-1\) nonzero residues \(j\). A saving \(q^{-c}\) for each individual residue with \(c<1\) cannot simply be summed against the lower (2), and neither (2) nor (3) licenses a signed lower after a nonlinear adaptive probe. The positive layer could have broadly spread nonzero residues. A joint receiver or genuine source-early concentration is still required.

The [finite check](../experiments/original_smooth_two_tooth_sidebands.py) uses a literal cubic score alphabet, compares (1) with direct complex arithmetic, certifies (2) by integer convolution, and checks (3) with separate signed tests in every small-prime residue. It also distinguishes smoothing from the one-tooth variance term. These are finite identities, not numerical evidence that the asymptotic scalar cut is closed.


## 4. The natural coarse modulus on the full uncut books, at any real displacement

Here is a stronger use of the [physical Fourier gap](original-level-physical-fourier-gap.md). Keep **all original terms** at a real displacement \(d\), with
\[
 G(v)=|F(v)|^2|F(v+d)|^2,\quad m=\int G,\quad U=\int G^2=H(d)
                     \ge n^{5+\delta},\quad C_*=U/m^2.
\]
Use fixed \(\delta>0\) and height \(M\le n^{C_0}\) as before. Note that \(m\le T_4\le L n^2,\ m\ge U/n^4\), by Cauchy and the pointwise bound \(G\le n^4\). Consequently \(n^{1+\delta-o(1)}\le C_*\le n^{3-\delta}\). No lower bound \(m\gg n^2\) has been assumed. Write \(\mu=G/m\) as a probability **density**, with \(\|\mu\|_2^2=C_*\).

For a fixed \(\gamma<\delta/3\), \(0<\gamma\), there is \(u>0\) fixed such that for **any** probability density \(\rho\) with \(\|\rho\|_2^2\le L C_*\) and any integer translate \(r\),
\[
 \sum_{H:\,|\widehat\rho(H-r)|\ge1-u}\nu(H)
              \ll n^{-\gamma}U .                                    \tag{4}
\]
In fact the near-unit preimage argument of §1 of the linked note is independent of the amplitude cutoff, and bounds the number of \(x\) with \(|\widehat\rho(v+f(x))|\ge1-u\) by \(n^{\xi+o(1)} C_*^{1/3}\) for **every** integer \(v\), with arbitrarily small fixed \(\xi>0\). To strip one slot without a cutoff, split \(G=F H_1+F(\cdot+d)H_2\), using only the larger of the two moduli as the divisor at each point (first in a tie, both quotients zero if the larger vanishes). These are exact measurable functions and
\[
             \|H_1\|_2^2+\|H_2\|_2^2
                      \le\int G^{3/2}\le\sqrt{mU}.
\]
Apply the stripped-frequency Cauchy bound to these two terms, paying a factor two. The extra phases \(e(df(x))\) have modulus one. Dividing by \(U\) gives
\[
         \ll n^{1+\xi+o(1)} C_*^{1/3}\sqrt{m/U}
          = n^{1+\xi+o(1)}(mU)^{-1/6}
          \le n^{-\delta/3+\xi+o(1)},
\]
as claimed. The actual spectrum on the left stays that of the **uncut** \(G\), including all interference across the two pieces; the split was used only in this upper bound. In particular
\[
 \sum_H\nu(H)^2=m^2\sum_H\nu(H)|\widehat\mu(H)|^2
                                \le(1-c)m^2U                         \tag{5}
\]
for some \(c=c(f,C_0,\delta)>0\). The same bound holds for \(\sum_H\nu(H)\nu(H-r)\), either directly or by Cauchy.

The resulting nonzero-sideband lower bound is
\[
              \frac{\mathcal R_C}{m^2}
                  \ \ge\ \left(\frac{C_*}C-1+c\right)U.              \tag{6}
\]
For **every** integer \(C\le(1+c/4)C_*\), even slightly *above* the natural scale, this is at least \(cU/2\). This is a true two-book excess over the zero quotient; it is not an assertion that the angular central value has lost a fixed fraction of its size. We have made no fine-grid alias approximation or change of real displacement.

## 5. A positive fraction of the original weighted lags have substantial neighbors

For suitable constants \(b,c_1>0\), every \(C\le(1+b)C_*\) has
\[
  \sum_{H:\ \sum_{H'\ne H,\ H'\equiv H\ (C)}\nu(H')\ \ge b m^2}\nu(H)
                                     \ \ge c_1 U .                  \tag{7}
\]
Indeed the lags with \(\nu(H)>(1-u)^2m^2\) have total weight \(O(n^{-\gamma}U)\) by (4). Any residue class containing a nonexceptional lag with neighbor sum below \(b m^2\) has total mass at most \(((1-u)^2+b)m^2\). Thus the total mass failing (7) is at most
\[
         O(n^{-\gamma}U)+(1+b)((1-u)^2+b)U.
\]
Choose \(b\) small enough that this is at most \((1-c_1)U\) for large \(n\). This is an owner-mass lower, not just a few huge pair contributions in (6).

One may impose a dispersion condition on the neighbor difference. Fix \(d\) before the following modulus selection, and a list of \(\le n^{\gamma'}\) nonzero integer multipliers \(j\) with \(0\le\gamma'<\gamma\). For all but a vanishing fraction of integers \(C\) in \([C_*,(1+b)C_*]\), or of the primes there, a lower of the form (7) still holds with \(b,c_1\) on the two sides replaced by \(b/2,c_1/2\), counting **only** neighbors for which
\[
              |\widehat\mu(j(H-H'))|<1-u
                    \quad\text{for every listed }j.                 \tag{8}
\]
To see this, the pushforward of \(\mu\) under multiplication by \(j\) is a probability with squared density norm at most \(C_*\), by Parseval (or fibre Jensen). For fixed \(H'\), use (4) with that probability and translate \(H'\); take the union over \(j\), and sum against \(\nu(H')\). The total excluded pair weight is \(\ll n^{\gamma'-\gamma}U^2\) before requiring a congruence. Each nonzero \(H-H'\) has only \(n^{o(1)}\) divisors by polynomial height on the original uncut transform; the interval has \(\gg_b C_*/\log C_*\) primes by the prime number theorem. Thus on average, the excluded distinct-neighbor weight at the requested modulus is \(o(m^2U)\). Markov twice, over the moduli and then over \(H\) with its true weight, proves the assertion. The list and \(d\) are fixed before \(C\); the unconditional (4)–(7) need no such order restriction.

This supplies nonzero integer sidebands across a positive portion of the actual mass, and prevents them from all having nearly constant phases against the original wave. It still does not show a signed lower after a source-dependent modulation, nor does (3) give a saving on the whole nonzero family by itself. In particular the ordinary central Cauchy floor \(U^2/C\) is compatible with (6).


## 6. The actual four-positive-root convention, and the *same* old prime on both pages

In fact (3) need not lose even the number of auxiliary residues on the original book. One can keep the real displacement chosen **after** the balanced prime, insist on the original positive-sum orientation, and take the natural coarse modulus to be a multiple of this very prime. Here are the details.

Use \(A\subset [1,M]\cap\mathbb Z,\ M\le n^{C_0},\ T=T_8\ge n^{5+\delta},\ 0<\delta\le1\), and \(L=n^{o(1)}\) (allowed to increase). Write
\[
 B(v)=F(v)^2F(v+d)^2,\quad |B|=G,\quad \omega(H)=|\widehat B(H)|^2,\quad
 U=\int |B|^2\ge T/L .
\]
Suppose \(p\in[n,2n]\) is a typical prime as specified below, with \(d\) allowed to depend on \(p\). With ordered \(P\in A^4\), let \(H(P)=\sum f(P_j)\), \(s(P)=f(P_1)+f(P_3)\), \(a(P)=f(P_1)+f(P_2)\); thus
\[
 \widehat B(H)=\sum_{P:H(P)=H}e(ds(P)).
\]
This is the **positive** integer sum, not a signed lag that would have to be changed by exchanging coordinates with the other shore. In particular the mark below matches positions \(1,2\), and the real shift matches \(1,3\), throughout. Write \(r_H\) for the unweighted multiplicity, so \(\omega(H)\le\min(m^2,r_H^2)\) and \(\sum_H r_H^2=T\).

The proofs of (4)–(7) hold with \(\omega\) in place of \(\nu\), allowing an arbitrarily small loss in the exponent since \(U\ge n^{5+\delta-o(1)}\). To verify this, divide \(B\), not \(G\), by the larger factor; the same squared-norm calculation holds. To upper bound its near-maximal coefficients, take \(\rho=B/m\) in (4). This is now a **complex** density of total variation one. The preimage proof still works: relative to the probability \(|\rho|\), insert the extra phase \(\rho/|\rho|\) in every slot at a given angle. It is common to all slots there and disappears in the absolute inner product at two good angles. Thus (7) supplies a weight \(\gg U\) of true centers and \(\gg m^2\) of distinct neighboring weight for each, for every \(C\le(1+b)C_*\). For this convention (1) uses \(B\) and the factor \(e(-Ha/D)\), with Fourier index \(-k\) in place of \(k\); reverse the shift in \(K\) as well. In (3) one uses \(I_B(\eta)=\int\overline{B(v)}B(v+\eta)\,dv\), which need not be real.

Take now
\[
 C=pD_0,\qquad C_*\le pD_0\le (1+b)C_*,\qquad
 B_j=\sum_{H\equiv j\bmod C}r_H^2.
\]
For almost all \(p\) as above, **each** choice of \(d\) with \(U\ge T/L\), then almost all integers (or primes) \(D_0\) in this interval, the following deletion is possible:
\[
 \mathcal E=\{(H,H'):\ H\ne H',\ H\equiv H'\pmod C,\ B_{H\bmod C}\le L_1m^2\},
 \qquad
 \sum_{\mathcal E}\omega(H)\omega(H')\gg m^2 U .                    \tag{9}
\]
Here \(L_1=n^{o(1)}\) is sufficiently large, and no near-unit neighbor exclusion (8) is needed. Indeed almost all \(p\) have
\[
 \sum_{H\ne H':\,p\mid H-H'}r_H^2r_{H'}^2\le LT^2/p
\]
by averaging the divisors of nonzero differences before choosing \(d\). Since \(C_*/p\ge n^{\delta-o(1)}\), averaging over \(D_0\) after \(p,d\), using divisors again, gives off-diagonal mass \(\le LT^2/C_*\le L Tm^2\) for almost all choices. For \(B_{H\bmod C}>L_1m^2\), either \(r_H^2>L_1m^2/2\), costing \(\le2T/L_1\) in \(\omega\) by counting and the individual cap \(m^2\), or the remaining class mass exceeds \(L_1m^2/2\), costing \(\le2LT/L_1\) by the off-diagonal bound. This discards \(o(U)\) in **center weight** for suitable \(L_1\), hence (9) by (7). Discarding entire classes keeps both directions clipped. No smallness of the discarded *product* weight is required.

For \(i=(H,a\bmod p)\) write \(m_i\) for the number of owners in the cell and use the original [positive marked weight](original-marked-crossing-walsh.md)
\[
 \lambda_i=\frac{r_H}{r_H+p m_i},\qquad
 \omega_p(H)=\sum_{i:\,H}\lambda_i
                    \left|\sum_{P\in i} e(ds(P))\right|^2.
\]
For every \(H\) with \(r_H>0\), Cauchy and \(\lambda_i m_i\le r_H/p\) give
\[
 \frac{\omega(H)}{2p}\le\omega_p(H)
       \le\sum_{i:\,H}\lambda_i m_i^2\le r_H^2/p .                 \tag{10}
\]
Use **the same** \(p,d\) and this weight on each page, including in all modulations below. For any fixed \(0<\beta\le\delta/16\) and almost every prime \(q\in[n^\beta,2n^\beta]\), let
\[
 \mathcal E_q=\{(H,H')\in\mathcal E:\ k=(H-H')/C\not\equiv0\bmod q\}.
\]
Averaging over \(q\) loses \(o(1)\) of the positive mass in (9), by divisors of \(k\ne0\) and Markov. Hence
\[
 \boxed{\displaystyle
       \sum_{\mathcal E_q}\omega_p(H)\omega_p(H')\gg m^2 U/p^2,\qquad
       \sum_{(H,H')\in\mathcal E_q}\frac{r_H^2r_{H'}^2}{p^2}
                                \le L_1m^2 T/p^2.}                \tag{11}
\]
This uses actual octets twice, with the unaltered two within-page equations and the extra nonzero quotient across pages. It makes no assertion that \(H(d)\) is approximately \(T\) with a small relative error.

## 7. No loss summing any number of sidebands or frequencies in a single adaptive probe

Write \(P\sim_p Q\) for the within-page marked relation (equal integer \(H\), equal \(a\bmod p\)). Sum over \((P,Q;P',Q')\) with these two marked relations and \((H(P),H(P'))\in\mathcal E_q\), at weight \(\lambda_i\lambda_{i'}\). Keep any extra phases \(e(d(s(P)-s(Q)+s(P')-s(Q')))\). Write \(x_j=3a_fP_j+b_f,\ y_j=3a_fQ_j+b_f\) where \(a_f,b_f\) are the leading and quadratic coefficients of \(f\).

Multiply each summand by
\[
 w(P,P',Q')\,v(Q,P',Q')\,
 e_q\left(c(P,P',Q')\sum_j x_j y_{\sigma(j)}^2+
                                \mathcal A(P,P',Q')\cdot y\right),       \tag{12}
\]
where \(|w|,|v|\le1\), \(c\in\mathbb F_q^\times\), \(\mathcal A\) is arbitrary and the permutation \(\sigma\) may depend on \(P,P',Q'\). The resulting sum is
\[
                     \ll L\,m^2T p^{-2} q^{-1/12}.                 \tag{13}
\]
In particular \(c\) may use the **actual** \(k\bmod q\), an arbitrary nonzero frequency depending on both totals, or any nonzero function of the entire second page and the first source. The real shift has not been replaced, and no factor \(q\) or \(R/C\) occurs.

To prove this, for each \(H\) take the maximum absolute first-page sum \(M_H\) at that total over all admissible first-page tests, with the factor \(\lambda_i\) included. Then
\[
         \sum_H M_H\le L(T/p)q^{-1/12}
\]
by the [four-source smooth polarization theorem](original-smooth-polarization.md): choose a maximizing test separately at each \(H\), absorb \(\lambda_i\) into the source, and also align the output phases separately there. These are legal functions on the disjoint true source and target fibers. The typical \(p,q\) of that theorem are imposed along with the preceding typicality conditions; its weights are arbitrary and its good-prime sets are independent of \(d,C\). For each \(H\), the entire available absolute second-page weight is at most \(B_{H\bmod C}/p\le L_1m^2/p\) by clipping and (10). Multiplication and summation prove (13). Interchange of the two pages gives the symmetric statement. The proof uses a maximum before the second-page sum, not a triangle inequality over \(q\) copies of the *full* first page.

For example one may test the actual residual \(S+\ell R\) in the linked theorem, with an arbitrary slope chosen from \(P,P',Q'\), multiplied by \(k\) and with an arbitrary such offset. A menu of \(J\) such equations, even with this extra page to inform it, captures at most \(LJ m^2T p^{-2}q^{-1/12}\) in absolute stock, by Fourier expansion of the zero test (use the unphased count, and (11) for its constant coefficient). This is a bound on supplied menus, not a proof that a menu exists. In particular the positive lower (11) is **before** (12). Power cancellation after *each* allowed modulation does not imply that lower is power-small. The missing assertion is a reason tied to the cubic stock that (11) must survive a useful nonconstant test, or a separate global upper. This is not a proof of the scalar cut.
