# Eight private scores do not imply one fully live literal word among sixteen native recuts

This is a physical counterexample to a **pointwise** conversion of the [all-stock small-lag private-score source](https://github.com/Su-long-ai/math/blob/27b3141197c6b0559c2018cff315c3e3e5cb2318/notes/support-original-small-lag-private-scores-on-curved-and-diffuse-banks.md) into the literal pair \(H',I\). It does not disprove a density-based source, the conditional live-port results on their narrower stocks, or the scalar theorem.

Use original lag shores \(X=(a,b,y,v),Y=(A,B,Z,V)\) with the **same exact nonzero** integer
\[
   t=f(a)+f(v)-f(b)-f(y)=f(A)+f(V)-f(B)-f(Z).
\]
Test all sixteen recuts that independently permute the same-sign roles \(\{a,v\},\{b,y\},\{A,V\},\{B,Z\}\). Every one is a literal reordering of the same physical roots, preserving the integer \(t\) and the named prime. They are not sign-reflections into an enlarged alphabet. In each orientation use \(C=f(a)-f(y)-f(A)+f(Z)\),
\[
 \begin{split}
 G&=f(a)-f(b)-f(A)+f(B),\\
 H'&=G\frac{(a-b)(y-v)-(A-B)(Z-V)}
             {(a-b-A+B)(y-v-Z+V)},\\
 I&= C(j-r)ks(k-s)(jk-rs), \quad(j,r,k,s)=(a-y,A-Z,b-v,B-V).
 \end{split}
\]
As usual a word is live at the prime only when every listed numerator and denominator factor is nonzero; a zero denominator is not silently canceled.

| \(f(x)\) | native \(q\) | upper physical shore \(X\) | lower physical shore \(Y\) | exact \(t\) | live \(H'\) | live \(I\) | simultaneous |
|---|---:|---|---|---:|---:|---:|---:|
| \(x^3\) | 23 | \((6,35,76,67)\) | \((4,18,56,8)\) | −180872 | 8 | 8 | 0 |
| \(x^3+x\) | 31 | \((6,26,33,45)\) | \((11,43,61,70)\) | 37820 | 6 | 6 | 0 |
| \(x^3+x\) | 43 | \((36,55,73,54)\) | \((8,46,69,42)\) | −351310 | 8 | 8 | 0 |
| \(x^3+3x\) | 67 | \((17,46,69,52)\) | \((26,55,78,70)\) | −280462 | 6 | 6 | 0 |
| \(x^3+x\) | 103 | \((26,51,70,63)\) | \((22,5,66,41)\) | −208060 | 8 | 8 | 0 |

Each row has eight distinct positive integer roots and eight nonzero scores that are distinct up to sign modulo its prime. Every prime is \(3\bmod4\), so the exact sign-pairing involution of a live symmetric stock is not a cure for lack of simultaneous liveness. For instance in the \(q=23\) row the original orientation has all four \(H'\)-factors unit while the mixed determinant in \(I\) vanishes; several other orientations fix that determinant but kill a different required \(H'\)- or \(I\)-factor. No sign calculation selects a dead port.

[Exact check](../experiments/check_support_native_private_sixteen_recut_obstruction.py) verifies all sixteen recuts and all literal factor values for these true integer records. The example is a finite pointwise obstruction, not a claimed family at the excess scale or a price for nonzero-lag word failures. The needed next step is an actual all-orientation-death incidence bound, or a different arithmetically justified live source without assuming any one of these recuts works on every private octet.
