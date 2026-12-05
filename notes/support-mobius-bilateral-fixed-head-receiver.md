# Two-sided uniform fixed-head receiver for one bilateral Möbius packet

**Scope.** On the literal [two-shore three-forecast Möbius chart](support-three-bilateral-mobius-forecasts.md), given either complete true row, one actual head from the opposite row, and the known matching prime \(q>3\), a common finite forecast triple determines only \(O(1)\) possibilities for the opposite **two integer Hadamard moment residues** \((B,S)\). The constant is uniform, without exceptional supplied center pairs, whenever the row and the forecast interpolation are defined on the real native unit chart modulo \(q\). If the product of distinct such primes from **one common global forecast triple** exceeds \(8M\), it reads the entire opposite true integer row at bounded multiplicity. Crucially the receiver lifts two height-\(O(M)\) moments, not an entire rational phase label or all its high coefficients. This is a new arithmetic terminal, not a proof that enough simultaneous primes actually occur on usable positive mass.

## 1. A rational fixed-head plane

Use the real ordered row \((x,y;u,v)\) at exact cubic \(t=f(x)-f(y)-f(u)+f(v)\) for \(f(X)=X^3+\kappa X\), and the same row variables
\[
\begin{gathered}
 B=x-y-u+v,\qquad S=x+y+u+v,\qquad
 a=x-y+u-v,\quad b=x+y-u-v,\quad P=ab,\quad X=a^2+b^2,\\
 K=3S^2+X+3B^2+16\kappa,\qquad \Theta=K/16,\\
 A=\Theta J=tB+\tfrac18(P^2-B^2 X+B^4),\quad
 Z=\frac{KP}{2P+6SB},\quad H=B^2+Z,\quad
 S_{\rm dual}=\tfrac{K}{32}(X+P^2/Z+Z).
\end{gathered}
\]
These are the actual parameters of its true source line and true target dual plane. Fix the actual \(x\), now the known physical head in the row being read. If \(S=B\), then \(y+u=0\); since \(f\) is odd, \(f(x)+f(v)=t\) fixes at most three \(v\)'s and hence at most three \((B,S)\). This includes the potentially nonunit head denominator in characteristic \(q\) even when the two raw negative slots themselves have multiple lifts. If \(S\ne B\), the genuine moment formulas are
\[
\begin{split}
 P&=-BS+4Bx-2B^2+\frac{8(t-f(x)-f(B-x))}{3(S-B)},\\
 X&=(4x-S-B)^2-2P .
\end{split}                                                       \tag{1}
\]
For verification, put \(m=(S-B)/2=y+u\), \(v=m+B-x\). Then \(3m\,yu=t-f(x)-f(v)+m^3+\kappa m\), and \(P-BS=4(yu-xv)\). Thus \(P,X\), the source calibration, and the target calibration are bounded-degree rational functions on the **same** actual \((B,S)\) plane. In particular \((B,S)\) determines the opposite row at at most two physical re-orderings in characteristic zero: \(v\) fixed, \(y+u=m>0\), \(yu\) fixed by its exact cubic score. We do not need uniqueness of the two roots at one small prime.

## 2. No affine fibre for either orientation, including over every good prime

Over any algebraically closed field of characteristic different from \(2,3\), fix \(x,t,\kappa\). On the chart of (1), the following two families of systems have uniformly boundedly many solutions in \((B,S)\), for **arbitrary** constants on their right-hand sides:
\[
 \text{source:}\quad K=c_1,\quad A=\alpha+\gamma B;
 \qquad
 \text{target:}\quad H=c_2,\quad S_{\rm dual}=\alpha'+\gamma' B.       \tag{2}
\]
More generally the second equation of either system can be any polynomial in \(B\) of degree at most three. In each system omit only the stated rational poles; zeros of a numerator not used as denominator are not presumed absent. It suffices by Bézout to exclude any curve in either system on the live chart.

For a curve with constant \(B\), (1) shows \(K\sim4S^2\) at formal \(S\to\infty\); this is already nonconstant. If \(B\ne0\), then \(P\sim-BS\) at the same infinity and \(H\sim-S^2\); if \(B=0\), the live target satisfies \(H=K/2\). Thus a constant-\(B\) curve is impossible on either shore.

For a curve with nonconstant \(B\), choose a place of its normalization over \(B=\infty\). Let \(\varepsilon=1/B\), put \(s=S/B\), \(p_0=P/B^2\), \(k_0=K/B^2\); these last two lower-case variables are normalized rational functions, **not prime names**. From (1),
\[
 p_0=-s-2+4x\varepsilon
          +\frac{8}{3(s-1)}
                \left[t\varepsilon^3-f(x)\varepsilon^3
                                 -f(B-x)\varepsilon^3\right],
\]
and the bracket tends to \(-1\), independently of the fixed parameters. Also
\[
 k_0=3s^2+(4x\varepsilon-s-1)^2-2p_0+3+16\kappa\varepsilon^2 .
\]
If \(s\) has a pole then \(p_0\sim-s,\ k_0\sim4s^2\) and \(H/B^2=1+k_0p_0/(2p_0+6s)\sim-s^2\); this excludes both constant \(K\) and constant \(H\). If \(s\to1\), \(p_0\) has a pole, \(k_0\sim-2p_0\), and \(H/B^2\sim-p_0\); again both excluded. Thus \(s\) has a finite residue \(s_*\ne1\), with residual values
\[
      p_*=-s_*-2-\frac8{3(s_*-1)},\qquad
      k_*=4s_*^2+2s_*+4-2p_* .                                   \tag{3}
\]

**Source.** Constant \(K\) means \(k_*=0\). From the formula for \(A\),
\[
      \left.8A/B^4\right|_{\varepsilon=0}
            =p_*^2-(s_*+1)^2+2p_*+1
            =-(s_*-p_*)(s_*+p_*+2) .
\]
The factor \(s_*+p_*+2\) is nonzero by (3). If \(s_*=p_*\), the same equation gives \(s_*^2=-1/3\), while \(k_*=4s_*^2+4=0\) gives \(s_*^2=-1\), impossible in the stated characteristics. Thus \(A\) has pole order exactly four times that of \(B\) at this place; it cannot be a polynomial of degree at most three in \(B\).

**Target.** Constant \(H\) means \(H/B^2\to0\). First \(2p_*+6s_*\ne0\): if it vanished, the finite limit of \(H/B^2\) would also give \(k_*p_*=0\). Here \(p_*=0\) implies \(s_*=0\), but \(p_*(s_*=0)=2/3\). Otherwise \(k_*=0\) and \(p_*=-3s_*\) imply \(k_*=4(s_*+1)^2\), hence \(s_*=-1\), inconsistent with \(p_*=3\) and (3). Thus the denominator is nonzero and
\[
          k_*p_*+2p_*+6s_*=0,\qquad k_*\ne0 .
\]
As \(Z=H-B^2\), its normalization tends to \(-1\), so
\[
    \left.32 S_{\rm dual}/B^4\right|_{\varepsilon=0}
              = k_*\big((s_*+1)^2-2p_*-p_*^2-1\big)
              = k_*(s_*-p_*)(s_*+p_*+2).
\]
The last factor is again nonzero. If \(s_*=p_*\), then \(s_*^2=-1/3\) and \(s_*\ne0\), while the first displayed target relation forces \(k_*=-8\); since \(k_*=4s_*^2+4\), this gives \(s_*^2=-3\), again impossible. Hence the quartic pole cannot match the supplied polynomial of degree at most three. This proves (2) uniformly. The proof takes residues at places in a function field, so it also covers ramification and algebraic branches at infinity, not just formal Laurent series with integral exponents.

## 3. Apply (2) to the original tested observations

A global triple \((w_i,k_i)\) of distinct finite forecasts determines rational projective coefficients, written in its clean nonaffine chart as \((\Theta_0,H_0,R_0)\), so at any tested prime its physical targets satisfy \(\Theta(E)=\Theta_0,\ H(F)=H_0,\ R(E,F)=R_0\). The calibrating residual really is
\[
 R(E,F)=2\Theta_E B_E D_F-\Theta_E H_F-A_E+S_{\rm dual}(F).
\]
With \(E\) complete and its opposite target head \(x\) supplied, the unknown target is therefore in \(H=H_0\), \(S_{\rm dual}=R_0+\Theta_E H_0+A_E-2\Theta_E B_E B\), the target case of (2). With \(F\) complete and the other head \(x\) supplied, the source is in \(K=16\Theta_0\), \(A=2\Theta_0 B D_F-\Theta_0H_F+S_{\rm dual}(F)-R_0\), the source case of (2). Fixed degree and the pole argument give the same absolute finite count for **every** observed residue triple on the clean chart, not just generic observed labels. Rows with \(S=B\) modulo \(q\) cost the at most three moment pairs from §1.

Every fixed global forecast already gives a divisor list of bank prime names from either complete known shore: \(q\mid\mathrm{num}(\Theta(E)-\Theta_0)\) or \(q\mid\mathrm{num}(H(F)-H_0)\), with genuine nonzero rational numerators of polynomial height by the [earlier bilateral construction](support-three-bilateral-mobius-forecasts.md). If bank primes have fixed-power size and their distinct known selected product is \(>8M\), CRT lifts the finite list of \((B,S)\) residues on the full integer boxes \(|B|,|S|\le4M\). The number of selected primes is at most a fixed constant in this bank per known row, so there are only \(O(1)\) such integer candidates per known head. If there are extraneous names, trying all subsets of the bounded list preserves that count. The exact \(t\) and (1) then reconstruct the physical row; summing over one complete quartet and one opposite root gives \(O(Ln^5)\), including its boundedly repeated native-prime names, **if** the original high-exponent positive sample can be shown to have such a same-forecast packet. The present unbiased triple sampling pays \(Q^{-2}\) in the original positive mass for a single hit and does not supply that many hits on the same pair at a usable cost. No claim is made that the receiver solves the packet-price problem.

[Reproducible exact regression](../experiments/check_support_mobius_bilateral_fixed_head_receiver.js) uses the actual \(t=p=1223\) two-shore pair \((1,9;25,26),(83,85;42,49)\). The same exact three finite global forecasts \(w=(17,29,41), k=(6435,9026,10567)\) are measured at two distinct genuine fresh primes \(47,71\), both below the real height \(M=85\). All eight original horizontal charts are live, all eight slots are genuinely private modulo both primes, and both unary name numerators are nonzero exactly. The two names multiply to 3337; the forward and reverse finite receivers each give one \((B,S)\) residue pair at either prime and lift to the two actual row moments \((-7,61)\) and \((5,259)\). This is a true fixture of a packet, not a positive theorem for such packets.
