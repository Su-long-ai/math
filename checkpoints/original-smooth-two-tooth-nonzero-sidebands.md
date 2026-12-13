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


## 4. Natural coarse scale using the one-slot physical gap

The [level physical gap](original-level-physical-fourier-gap.md) sharpens (2) when \(G\) is the actual nonnegative weight supported on a true level \(E\) at any fixed scalar excess. Use \(\mu=G/m\), of density cost exactly \(C_*=U/m^2\), and use \(G\) as the supported wave. Then
\[
               m^{-2}\sum_H \nu(H)^2=\|\mu*G\|_2^2\le(1-c)U
\]
with fixed \(c>0\). Applying the exact residue-class Cauchy inequality once more gives
\[
             \mathcal R_C/m^2 \ge (C_*/C-1+c)\,U.                  \tag{4}
\]
Thus every \(C\) up to \((1+c/4)C_*\) (including the actual natural coarse scale, rather than a factor-four undersizing) has at least \(cU/2\) of normalized nonzero smooth mass. This can first be read for the supported continuous wave, where all \(\nu\) and squared sums converge absolutely. A sufficiently accurate positive finite-bandwidth approximation preserves the fixed margin: \(\nu_R\to \nu\) in \(\ell^1\) by Parseval and Cauchy, while \(m_R\to m,\ U_R\to U\). The small-prime typical deletion and finite character identity are then applied to that polynomial-height approximation. Formula (4) names no preferred nonzero residue or geometrically useful sign.
