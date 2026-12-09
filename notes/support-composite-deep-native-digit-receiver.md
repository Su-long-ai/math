# Composite nested radix: retain the true deep-digit count across all valuation profiles

**Unrestricted scalar cubic eighth moment OPEN.** This extends [the sharp prime-power receiver](support-deep-native-digit-receiver-at-raw-height.md) to arbitrary genuinely composite square radices, not just roots with two unit derivatives. It applies to a supplied nested physical deck; no statement supplies such a deck from the general middle-amplitude level.

Let \(B=L^2\) be an integer square, \(q=B^d\), \(\log\log M=o(\log L)\), \(\log L=o(\log M)\), and \(q\le M^{C_0}\). Write the fixed cubic in depressed integral coordinates \(P(x)=x^3+\kappa x\), and suppose every prime of \(B\) is good (not \(2,3\), nor dividing \(\kappa\ne0\)). Fixed general integral cubics follow via integer depression, omitting its fixed bad primes. For independently chosen \((\lambda_i,B)=1\) and real centers \(c_i\), the tests are
\[
                       \|\lambda_iP(x)/B^i-c_i\|
                                \le L^{-1+o(1)},\qquad 1\le i\le d .
\]
For nonpure \(P\), \(q\ge M^{1+\epsilon_0}\) implies at most \(M^{1/2-c}\) actual roots \(1\le x\le M\), with a fixed \(c>0\). For pure cubes this all-root theorem holds for \(q\ge M^{3/2+\epsilon_0}\). At \(q\ge M^{1+\epsilon_0}\) the latter also holds on roots with small combined valuation (\(\prod_{p\mid B}p^{v_p(x)}\le M^\beta\), for small fixed \(\beta>0\)). All constants permit fixed margins. Positive translated shared-offset whole-cell padding then applies just as in the [prime-power result](support-deep-native-digit-receiver-at-raw-height.md#3-the-least-height-scalar-application-has-the-lower-cutoff-also-for-pure-cubes).

## 1. Simultaneous physical valuation profiles

At each prime \(p\mid B\) use a true profile, fixing a critical ball if needed. For nonpure cubics:
- Unit noncritical roots impose no raw or score divisor.
- For a critical unit, \(\nu=v_p(P'(x))\) equals the distance valuation to its chosen simple critical point. Impose \(x\equiv a_0\bmod p^\nu\), give the raw step \(p^\nu\) and the score scaling \(p^{2\nu}\).
- For \(\nu=v_p(x)>0\), the score scaling is \(p^\nu\), the raw step \(p^\nu\), and the derivative normalization of the nonconstant part is \(p^{2\nu}\).

For pure cubics take raw step \(p^{v_p(x)}\), score scaling \(p^{3v_p(x)}\), and no derivative normalization. Glue the actual root congruences by CRT. Write the physical roots of this profile as \(x=a_0+R z\), with \(a_0=0\) in the pure case. Denote the product of score scalings by \(S\), and of derivative normalizations by \(D\). These have \(S\mid R^2\) for nonpure, \(S=R^3\) for pure, and \(SD\mid R^3\) in both cases. The actual polynomial
\[
                    Q(z)=\frac{P(a_0+Rz)-P(a_0)}{S}
\]
has integer coefficients, and \(Q'\) is a unit on each retained root at every \(p\mid B\). Also \(Q'=c_0+D R_1\), with \(R'_1=Q''/D\) a unit there. To check this for the nonpure nonunit slots, \(v_p(R^2/S)=\nu\) and \(v_p(a_0)\ge\nu\), so the nonconstant coefficients of \(Q'\) are divisible by \(p^{2\nu}\); the second derivative has exactly this valuation at the actual roots. At the critical-unit slots \(R^2/S\) is a unit locally, as is \(P''\). Integrality of the normalized score at the critical slots follows by Taylor and \(v_p(P'(a_0))\ge\nu\). The pure normalized polynomial is \(z^3\).

The number of actual profiles is \(M^{o(1)}\) uniformly in \(B\). In fact \(R\) is supported on primes of \(B\) and is bounded by \(|xP'(x)|=O_P(M^3)\) in the nonpure case, apart from the finitely many exact critical roots. In the pure case \(R\mid x\). The number of integers \(R\le M^C\) on that fixed support is \(M^{o(1)}\) by the Rankin product \(M^{C\eta}\prod_{p\mid B}(1-p^{-\eta})^{-1}\) for arbitrary fixed \(\eta>0\), using \(\omega(B)=o(\log M)\). The additional choices of types and critical residues cost only \(O(1)^{\omega(B)}\). No new prime is adjoined in any profile.

## 2. Large raw step: count a mixed prefix of the actual modulus chain

After the actual score division by \(S\), the residue tests on \(Q(z)\) have moduli
\[
                 m_i=B^i/\gcd(B^i,S).
\]
Indeed each \(\lambda_i S/\gcd(B^i,S)\) is a unit at modulus \(m_i\), and the constant \(P(a_0)\) changes only the supplied center. The positive ratios \(b_i=m_i/m_{i-1}\) divide \(B\). Given a lower residue modulo \(m_{i-1}\), test \(i\) admits \(O(1+b_i L^{-1+o(1)})\) residues of the next digit. This is \(L^{o(1)}O(\sqrt{b_i})\), even for the irregular initial moduli. So the prefix modulo \(m_i\) has at most \(M^{o(1)}\sqrt{m_i}\) possible scores. Unit-derivative lifting in each coordinate and CRT give at most \(3^{\omega(B)}\) root residues per score. In the actual normalized raw interval of length \(Z\ll 1+M/R\), choose the largest \(m_i\le \min(m_d,Z)\), losing at most \(B=M^{o(1)}\) at this cutoff. The count is
\[
                   \ll M^{o(1)}(Z/\sqrt{m_i}+\sqrt{m_i}).
\]

When \(R\ge M^\beta\), this suffices. If \(m_d\ge Z\), use the saving in \(\sqrt Z\). Otherwise \(m_d\ge q/S\) and the leading term is at most \(M^{o(1)}M\sqrt S/(R\sqrt q)\). For nonpure \(S\le R^2\), \(q\ge M^{1+\epsilon_0}\) gives a power below \(M^{1/2}\). For pure take \(q\ge M^{3/2+\epsilon_0}\) and \(R\le M^{1/2+\epsilon_0/6}\), again giving a fixed saving. Above that raw tail, the original one residue class modulo \(R\) already costs \(O(1+M/R)\); the same trivial check may be used in the nonpure case. The cutoff argument also allows \(m_i=1\); in the nontrivial valuation ranges the lower bound on \(m_d\) in fact has fixed positive exponent. Sum the actual profiles, not an artificially independent choice of a score for each prime.

## 3. Small raw step: synchronize the remaining modes at subcost

Now \(R\le M^\beta\). Choose a small fixed parameter \(\omega>0\). Put into \(B_2\) the full square factors of \(B\) at those primes \(p\) with \(v_p(SD)>\omega d\,v_p(B)\); write \(B=B_1B_2\) with \((B_1,B_2)=1\). Then \(B_2^d\le (SD)^{1/\omega}\le M^{3\beta/\omega}\), and \(\log B_1=(1-O_{C_0}(\beta/\omega))\log B\). Partition the actual \(z\)'s by \(z\bmod B_2^d\) (paying at most \(B_2^d\) true classes), and in one class put \(z=a_2+B_2^d z_2\),
\[
               Q_2(z_2)=\frac{Q(a_2+B_2^d z_2)-Q(a_2)}{B_2^d}.
\]
This is an integer polynomial with unit first derivative on the true retained roots for \(B_1\). Write \(D_1,S_1\) for the \(B_1\)-parts of \(D,S\). The nonconstant derivative decomposes as \(Q_2'=c_2+D_1 R_2\), with \(R'_2\) a unit for \(B_1\): the discarded factor \(D/D_1\) and \(B_2^d\) are units there. The original phase tests on \(Q_2\) have moduli \(B_1^i/\gcd(B_1^i,S_1)\) by dividing \(S B_2^d\) and changing their actual constant terms. One cannot simply project arbitrary output intervals modulo \(B_1^i\); fixing the actual **raw** \(B_2^d\) class supplied that division.

Take \(k_0,k_D\le\omega d+1\) so \(S_1\mid B_1^{k_0}\), \(D_1\mid B_1^{k_D}\). Discard the first \(k_0\) tests for this upper bound. The remaining ones have identical mixed initial radix \(R_0=B_1^{k_0}/S_1\) followed by powers of \(B_1\). Set \(v=k_0+k_D\) and \(s=B_1^v/(R_0D_1)\in\mathbb N\). The mixed initial radix and the prefix correction may both exceed one radix block, but \(R_0s\le B_1^v\) will be a small paid power. The effective normalized conductor is \(B_1^d/S_1\ge M^{1+\epsilon_0-3\beta/\omega-3\beta}\); the actual parameter length is \(Z\asymp 1+M/(R B_2^d)\ge M^{1-\beta-3\beta/\omega}\), with constant-factor endpoint allowances.

Apply the [deep true difference argument](support-deep-native-digit-receiver-at-raw-height.md#1-do-not-enumerate-the-original-long-difference) with base \(B_1\), initial radix \(R_0\), \(\ell=\lfloor\tau j\rfloor\), and \(R_0 B_1^{j+\ell}\ge Z\) minimal. The actual interval widths in each full block are at most \(L_1^{1+o(1)}\), \(L_1=\sqrt{B_1}\), since the original arcs have relative width \(L^{-1+o(1)}\). To check every extra cost in that argument:
- Expose the first \(R_0B_1\) raw residues before using the unit derivative on the full blocks. This incurs at most the factor \(R_0\) in addition to the already budgeted \(B_1^{O(1)}\).
- A genuine high-part difference \(h=sB_1^u b\) within one \(s\)-class gives a derivative arc after subtracting \(s b c_2\) and dividing by \(s D_1=B_1^v/R_0\). These are **the same** \(R_0B_1^i\) digit boundaries as the original test. The first derivative and \(R'_2\) are both actual \(B_1\)-units; multiplication by each inherited unit ratio does not enlarge the bad slope estimate except for \(O(d^2)\). The divisor count of bad slopes and determinant row count did not assume prime power base.
- Poverty at deep levels has at most \(sH^{u_0}\) initial raw prefixes (H the digit width), since the true unshifted first \(u_0\) high score tests cost \(H^{u_0}\) modulo \(B_1^{u_0}\), and the extra \(s\)-lift is paid once. In the good branch \(|b|<B_1^{\ell-u}\), exactly as before; neither \(R_0\) nor the original high-part difference needs to be re-enumerated across each digit.

Fix \(\tau<1\) so \(2/(1+\tau)<1+\epsilon_0/4\), then fix the positive deep-tree exponent margins with \(v/j\le\alpha<(1-\tau)/2\). Choose \(\omega\) sufficiently small compared to these margins and \(C_0\), then \(\beta\) sufficiently small compared to \(\omega,\epsilon_0\) and those same margins. In particular \(v\le 2\omega d+2\) gives the required \(v/j\le\alpha\), and both the factor \(R_0s\le B_1^v\le M^{2\omega C_0+o(1)}\) and the \(B_2^d\) class sum are absorbed by the fixed deep-tree exponent saving. The required modulus \(R_0B_1^{2j}\le Z^{2/(1+\tau)}B_1^{O(1)}\) is available with a fixed margin. Thus the total count is \(O(M^{1/2-c})\), after summing the subpower actual profiles. This proves the asserted composite-radix receiver.

## 4. Pure least-height scalar cleanup

For pure cubes at \(q\ge M^{1+\epsilon_0}\), remove the actual \(R\ge M^\beta\) pieces solely in a least-height counterexample. Each piece \(x=Rz\) has its own true eighth integral equal by Haar invariance to the integral of the same pure cubic at smaller height \(M/R\). There are \(M^{o(1)}\) such pieces; Hölder over their cardinalities and Minkowski show the removed integral is at most \(C_0 M^\epsilon n^5 M^{-\beta\epsilon+o(1)}\). For a fixed rational pure center \(r=b_0/d_0\), choose from each \(R\) a divisor \(R'\equiv1\bmod d_0\) by rounding each prime's exponent down to a multiple of its multiplicative order modulo \(d_0\). All these primes are good, and \(R/R'\le(\operatorname{rad} B)^{O_P(1)}=M^{o(1)}\). The actual map \(x\mapsto r+(x-r)/R'\) is then integral. There are at most a bounded number of outputs in the nonpositive range per profile, which can be separately discarded. This is the same fixed polynomial after a constant phase and a Haar dilation. Markov on the original high set then permits the whole-cell argument on the remaining true roots. In particular the supplied complete nested deck, with independent units and \(q\ge M^{1+\epsilon_0}\), is paid across all amplitudes at \(M\asymp n^2\) under that least-height and least-cardinality premise. This extends the prime-power arithmetic family; it does not turn arbitrary independent CRT frequencies into nested directions.
