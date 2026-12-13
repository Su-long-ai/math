# A single native top digit can give a sixth-scale modular alias

**Exact negative calibration for a one-prime shortcut.** This is not a counterexample to the true cubic eighth-moment inequality, not a true fifth-scale endpoint, and not the previous paired \(p^4\)-alias construction. The true scalar eighth moment of the set constructed here is **not bounded** by this argument. It only disproves replacing the original integer equation by the congruence modulo a single \(p^3\), even with raw and score residue injections and genuine cubic lifts at critical height.

For every fixed integral cubic \(f(X)=a_fX^3+b_fX^2+\cdots\) and sufficiently large prime \(p\nmid 6a_f\), there exists \(A_p\subset[1,p^2]\cap\mathbb Z\) of size \(n\asymp_f p\) such that both \(x\bmod p\) and \(f(x)\bmod p\) are injective on \(A_p\), and all actual \(f(x)\bmod p^3\) lie in one interval of \(p^2\) consecutive residues. Hence
\[
                 \frac1{p^3}\sum_{u\bmod p^3}
                         \left|\sum_{x\in A_p}e(uf(x)/p^3)\right|^8
                         \gg_f n^6 .
\]
In particular, a receiver assuming only one such native modular injection cannot give \(L n^5\) for the modular ledger. No actual integer score was altered.

Write \(x=r+pt\), \(0\le r,t<p\), and assume \(B(r)=3a_fr+b_f\ne0\bmod p\), excluding at most one residue \(r\). Modulo \(p^3\) the expansion is
\[
    f(r+pt)=f(r)+p f'(r)t+p^2B(r)t^2 .
\]
Choose ordinary digit representatives \(f(r)\equiv e_0+p e_1+p^2 e_2\bmod p^3\) and \(f'(r)\equiv d_0+p d_1\bmod p^2\), all digits in \([0,p)\). The top digit of the actual value is
\[
                   C_r(t)\equiv e_2+d_1 t+B(r)t^2+
                                \left\lfloor\frac{e_1+d_0t}{p}\right\rfloor
                     \pmod p.
\]
For each fixed nonzero integer difference \(h\) with both \(t,t+h\in[0,p)\), the difference of the two floors takes at most two integer values. The other part of \(C_r(t+h)-C_r(t)\) has nonzero linear slope \(2B(r)h\bmod p\). Each floor value permits at most one \(t\). Thus the collision count of \(C_r\) is at most \(p+4(p-1)<5p\), and Cauchy gives \(\#C_r([0,p))\ge p/5\). For \(r=0\), the single choice \(x=0\) may be discarded at loss one digit; or discard this residue outright.

Average over the \(p\) possible common top digits \(c\). Some one digit is reached by \(\gg p\) distinct residues \(r\), and choosing one admissible \(t\) per \(r\) gives strict raw injection on a set of actual roots. Each value of \(f(r)\bmod p\) has at most three raw preimages, so a further fixed-factor deletion gives strict score injection as well. The four-positive sums of the resulting residues lie in the image modulo \(p^3\) of a single interval of length \(4p^2\). Cauchy bounds their exact modulo-\(p^3\) squared representation sum below by \(n^8/(4p^2)\). This is the modular integral in the statement.

One may also read off near-unit coherence at the single exact angle \(1/p^3\), since the arc occupied by these scores has length \(1/p\). A single such angle does not give appreciable measure in the true Fourier integral, and no uniform comparison of \(T_8(A_p)\) with the congruence ledger follows. The construction depends on the prime and supplies no common concentration at independently selected primes. Handling the aliases simultaneously across moduli, or retaining the original equality as in the true cross-mark ledger, remains necessary.


The finite [companion runner](../experiments/original_native_top_digit_alias.py) checks the actual Taylor/carry, fixed-step collision bounds, both strict injections, and both moments on four fixed cubics and nine primes. [Actions 49143283324](https://github.com/Su-long-ai/math/actions/runs/49143283324/job/151172937214) passed. For example \(p=29,f(x)=x^3,n=20\), the true count was \(3{,}296{,}140\) and the mod-\(p^3\) count \(20{,}342{,}088\). These numbers are a finite comparison only; they do not prove a true asymptotic upper for this family.
