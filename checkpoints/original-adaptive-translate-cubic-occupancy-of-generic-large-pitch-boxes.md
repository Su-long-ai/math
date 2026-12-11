# Most large-pitch score boxes have no three cubic hits, even under an adaptive translate

Unlike the [generic raw-address moment theorem](original-generic-raw-addresses-uniform-cubic-eighth-at-diagonal-scale.md), this concerns a host in the **score** rather than raw variable. Here \(f\) is any fixed integer cubic, the true raw roots satisfy \(|x|\le M\), and \(S=f([-M,M]\cap\mathbb Z)\). Take any integer address box \(B=\prod_{i=1}^r[0,H_i-1]\), put \(D=B-B,\ H=\max_i H_i\), and let the pitches \(w_i\) be independent integer variables of maximum atom \(1/U\). Randomness is on the pitches only; the translate \(z\) may be any integer chosen *after* seeing every pitch. Then
\[
 \Pr\big\{\exists z:\, |S\cap(z+w\cdot B)|\ge3\big\}
 \ll_f |D|^2 M^3/U^2+|D| H^2 M^{3/2+o(1)}/U. \tag{1}
\]
In particular a high-rank host of volume \(n^{2+o(1)}\), with \(r=o(\log n)\), \(H=n^{o(1)}\), critical raw height \(M=n^{2+o(1)}\) and \(U=n^{6-o(1)}\), has at most **two distinct actual cubic score values** on *every* translate, with failure probability at most \(n^{-1+o(1)}\). The conclusion is about distinct scores; a score can have up to three raw roots. Properness is not required and itself fails with probability at most \((|D|-1)/U\). The difference volume condition on rank cannot be dropped by pretending a Boolean box has a subpower-doubling difference set.

Indeed, three distinct scores give two nonzero distinct address differences \(b,d\in D\) from one common actual address and true roots \(x_0,x_1,x_2\), with
\[
 w\cdot b=f(x_1)-f(x_0),\qquad w\cdot d=f(x_2)-f(x_0).
\]
There is no union over \(z\) or over the original anchor address. For independent differences, choose the first nonzero two-column minor, freeze the other pitches, then at most one integer pair of pitches works (the determinant need not be a unit). Union over differences and true roots gives the first term of (1). For dependent differences write \(b=k h,\ d=\ell h\), with one primitive integer vector \(h\in D\), \(0<|k|,|\ell|\le H\), \(k\ne\ell\). Any such triple satisfies
\[
 \ell f(x_1)-k f(x_2)+(k-\ell) f(x_0)=0.
\]
Uniformly in the nonzero multipliers this has at most \(M^{3/2+o(1)}\) original ordered triples: for the interval sum \(F(t)=\sum_{|x|\le M} e(t f(x))\), apply Hölder to the three integer dilates, two in \(L^4\) and one in \(L^2\). The full fourth moment is at most \(M^{2+o(1)}\) by the elementary binary nonzero-gap divisor bound; equal scores have only \(O_f(M)\) pairs, so the second moment is \(O_f(M)\). Given the root triple and \((h,k,\ell)\), one nonzero coordinate of \(h\) fixes a pitch, hence probability at most \(1/U\). This proves the second term.

More generally, having \(j+1\) hits with affinely independent address differences has probability at most \(O(M)(O(|D|M)/U)^j\), using an invertible \(j\)-column minor exactly as before. A translate carrying \(m\) distinct values must have affine address rank at least \(\log m/\log H\) when \(H>1\), by injective coordinate projection on an affine span. Thus in this model \(n^{c}\) true hits, for any \(c>0\), are superpolynomially rare. Conversely, this is **not** a distribution theorem for the adaptive inverse-problem host obtained from true cubic roots. A [concrete planted host](https://github.com/Su-long-ai/math/blob/af7c12e76a80829ca8edb5a1c88f6b0c18b84141/notes/support-planted-cubic-hits-in-fourier-flat-score-boxes.md) has many actual roots on its designated translate; those pitches have deliberately imposed arithmetic structure. No uniform cube scarcity for exceptional pitches is inferred.

[GitHub Actions finite regression](https://github.com/Su-long-ai/math/actions/runs/48844972883/job/150194749121) checks all nonempty translates (420, 516 and 504) for three actual boxes. It includes dependent pure and nonpure triples, independent true triples with a determinant of absolute value greater than one, and 270 exact weighted multiplicity Hölder checks (including a noninjective cubic). This tests the counting mechanism rather than claiming that a small sample proves (1).
