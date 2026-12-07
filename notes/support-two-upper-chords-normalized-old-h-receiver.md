# Two true upper chords pay an exact normalized old additive forecast

Fix the same physical old crossed chart as in the [literal Hks identity](https://github.com/Su-long-ai/math/blob/c728be4850e90be616cd3c5722feebaf4b5abb85/notes/support-native-hks-same-prime-haar-diagnosis.md). Use two actual four-root rows \(E=(x,y;X,Y)\), \(F=(u,v;U,V)\) at the same **exact** crossed score \(C\ne0\), each satisfying
\[
 f(x)-f(y)-f(X)+f(Y)=C=f(u)-f(v)-f(U)+f(V),
 \qquad f(z)=z^3+\kappa z.
\]
Write \(j=x-y,\ r=X-Y,\ k=u-v,\ s=U-V\), all true nonzero gaps, and work on the actual exact open chart \((j-r)(k-s)\ne0\). Then
\[
 \lambda=\frac{H}{C}=\frac{jk-rs}{(j-r)(k-s)}
\]
is the normalized old additive value in this physical orientation, before any modular reductions. This note is about **giving \(\lambda\)**, not giving the unnormalized \(H\) and not giving only a residue.

**Four-root forecast.** For every fixed polynomial-height forecast of \(\lambda\) from just the two genuine *upper* chords \((x,y),(u,v)\), at most \(O(Ln^5)\) original scalar octuples satisfy it. Here \(L=M^{o(1)}\); arbitrary dependence of the forecast on these four physical roots is allowed, and \(C\), the lower-score values and the lower chord gaps are not supplied. A preset list of \(J_0\) forecasts costs at most \(O(LJ_0 n^5)\). The output is an original count, not a proof that a short forecast exists on excess.

## 1. Exact bilinear factor and the necessary exceptional orientation

If \(\lambda=a/b\) is reduced and \(\lambda\ne-1\), the displayed exact formula is equivalent to
\[
 ((a+b)r-aj)((a+b)s-ak)=b^2jk\ne0 .
\tag{1}
\]
Thus the known two actual upper chords and one forecast value give at most \(O(L)\) choices of the **true lower gaps** \((r,s)\), by choosing a signed divisor of the known nonzero polynomial-height right-hand side. There is no loss of extra \(C\) or phase names.

At the special value \(-1\), (1) no longer separates. Bound the entire true \(\lambda=-1\) branch by swapping upper and lower chords in both records. It changes \(C\) to \(-C\), preserves true chart nonvanishing and all eight physical roots, and makes the new normalized value \(+1\). This last value is a **constant** forecast even with the new upper chords, so apply (1) there. This is a bijective count of the constant exceptional value; it does not transport an adaptive nonconstant forecast to a different four-root cut.

## 2. Restore the centres from the actual exact cubic lag

For fixed upper physical chords put \(t=f(x)-f(y)-f(u)+f(v)\); this integer is already known. The genuine lower chords satisfy the same \(t\). Writing \(M_1=X+Y,\ M_2=U+V\), their cubic equation is
\[
             3rM_1^2-3sM_2^2
             =K:=4t-r^3+s^3-4\kappa(r-s).
\tag{2}
\]
When \(K\ne0\), multiply (2) by \(3r\) and obtain
\[
              (3rM_1)^2-rs(3M_2)^2=3rK\ne0 .
\]
This has \(O(L)\) integer solutions of polynomial height, uniformly in the actual nonzero integers \(rs,3rK\). For positive square \(rs\) this is an ordinary difference-of-squares factorization. Otherwise write \(rs=d h^2\) with \(d\) squarefree and view the left side as a norm in \(\mathbb Q(\sqrt d)\). There are at most divisor-many choices for the principal integral ideal of the element, since its norm is fixed and there are at most two primes over each rational prime. For each such ideal, generators differ by units. Imaginary quadratic units are bounded in number; real quadratic units contribute \(O(\log M)\) in the polynomial-height interval (the generator's archimedean expansion factor is at least the golden ratio). Both conjugates are polynomial-height, and the nonzero fixed norm gives a reciprocal lower bound for each. All factors are within \(L\). The centres and gaps then recover the actual four lower slots uniquely up to checking parity and membership.

If \(K=0\), for each chosen first actual lower head \(X\) its mate \(Y=X-r\) is fixed. Then (2) determines \(M_2\) up to sign (at most two choices, also when signs force both centres zero). Thus this exceptional equation gives only \(O(n)\) completions for the fixed gaps. In total a fixed forecast at fixed upper four roots gives \(O(Ln)\) true lower choices. Summing the at most \(n^4\) upper choices proves the claim. It also gives \(O(Ln^4)\) over all true pairs from the nonzero-\(K\) branch alone.

## 3. A more general four-root adaptive receiver

The same argument prices a polynomial-height affine bilinear forecast in the two unknown true lower gaps:
\[
            A_0rs+B_0r+C_0s+D_0=0,\qquad A_0\ne0 ,
\]
where every coefficient may be chosen from the same four exposed upper roots. Indeed \((A_0r+C_0)(A_0s+B_0)=B_0C_0-A_0D_0\). If the right side is nonzero, divisor choices determine \(r,s\), followed by (2). If it is zero, one of the two actual lower gaps is fixed: choose one actual root in that chord and recover its mate, use the known exact \(t\) to read the other lower chord's exact cubic score, and use the divisor bound for its nonzero score. Zero scores may not be counted by this last divisor argument; the statement works on the already nonzero-score or private monotone tail.

All of this permits an arbitrary forecast based on four specific early physical roots, but no forecast chosen after seeing a missing lower head, the true unknown \(C\), or individual modulus names. In particular a broad native distribution of \(H/C\) modulo a growing old \(Q\) does not give a short exact list of \(\lambda\)'s, and no new nonprincipal lower is asserted.

## 4. The zero norm is itself a global cut; another exact ratio is readable

On \(K=0\), the true gaps solve \(F(r)-F(s)=4t\) with \(F(z)=z^3+4\kappa z\). For \(t\ne0\) the elementary cubic divisor lift already gives \(O(L)\) choices of \(r,s\) from the complete actual upper chords, *without knowing a normalized forecast*. Then the zero norm (2) yields \(O(n)\) completions as above. Thus the whole degeneracy is a global \(O(Ln^5)\) cut independent of any supplied \(\lambda\). The exact \(t=0\) case is already a paid ordinary cubic-energy diagonal; on the private stock \(r=s\) in this specific degeneration would also force the lower chords to agree or reflect.

On the same exact open chart define the nonzero integer
\[
                    W=k s(j-r)^2(k-s)^2.
\]
It is the literal \(\mathcal A/H\) wherever \(H\ne0\), but this polynomial definition still makes sense on \(H=0\). A single polynomial-height exact forecast of \(W\) from the same two actual upper chords permits only \(O(L)\) lower gap pairs: first \(s\) is a signed divisor of \(W/k\), then \((j-r)^2=W/(ks(k-s)^2)\) has at most two integer preimages. Therefore the same global fifth-power and nonzero-norm fourth-power prices hold for this **different** exact normalized receiver. Neither a single \(\mathcal A\) observation modulo small \(Q\) nor a denominator of \(W\) (which is an integer) is the supplied label here.

The finite signed regression checked 6,932 true all-private octuples of several fixed cubics against (1), (2), and the exceptional reversal. The pure-cube octuple with upper \((18,14),(23,21)\), lower \((10,1),(17,16)\) has \(C=2089,t=182,\lambda=1/5\) and \(K=0\). The pure-cube octuple with upper \((7,2),(15,5)\), lower \((13,4),(30,28)\) has \(C=-1798\) and \(\lambda=-1\) in the open chart. The examples show why both exceptions need genuine treatment, not a blanket exclusion based on real positivity of the roots.
