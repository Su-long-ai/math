# A01 — cross-sign defect dispersion eliminates the slope-determinant zero branch

Status: **PROVED.**  This strengthens
[a01-first-prime-typeii-dictionary.md](a01-first-prime-typeii-dictionary.md).
The unrestricted scalar eighth moment remains OPEN.

Keep the notation
\[
t=P(x)-P(y)-P(z)+P(w),\qquad
j=x-y,\qquad j'=z-w,
\]
and define the two linear pair-gap combinations
\[
h_-=j-j'=x-y-z+w,
\qquad
h_+=j+j'=x-y+z-w.
\]
For a first-prime-marked record, the Type-II slope determinant from the previous note satisfies
\[
\Delta\equiv0\pmod p
\iff
p\mid h_-h_+.
\tag{1}
\]

The old heavy-level theorem supplied broadness in \(h_-\).  The new point is that the same strength holds for the **cross-sign defect** \(h_+\).

## 1. Mixed-sign joint collision budget

Let
\[
F(\alpha,\beta)=\sum_{x\in A}e(\alpha P(x)+\beta x).
\]
For the full ordered four-root family, the generating function for \((t,h_+)\) is
\[
\begin{aligned}
\mathcal R_+(\alpha,\beta)
&=
\sum_{x,y,z,w\in A}
e\!\left(
\alpha(P(x)-P(y)-P(z)+P(w))
+\beta(x-y+z-w)
\right)\\
&=
F(\alpha,\beta)\overline{F(\alpha,\beta)}
\overline{F(\alpha,-\beta)}F(\alpha,-\beta)\\
&=
|F(\alpha,\beta)|^2|F(\alpha,-\beta)|^2.
\end{aligned}
\tag{2}
\]
Therefore, if \(M_{t,k}\) denotes the full multiplicity at scalar level \(t\) and cross-sign defect \(k=h_+\),
\[
\sum_{t,k}M_{t,k}^2
=
\int_{\mathbb T^2}
|F(\alpha,\beta)|^4|F(\alpha,-\beta)|^4
\,d\alpha\,d\beta.
\tag{3}
\]
Cauchy and \(\beta\mapsto-\beta\) give
\[
\sum_{t,k}M_{t,k}^2
\le
\int_{\mathbb T^2}|F(\alpha,\beta)|^8.
\tag{4}
\]
The coefficient-uniform two-phase sixth moment already used for the ordinary defect gives
\[
\int_{\mathbb T^2}|F|^6\ll_{P,\eta}M^\eta n^3,
\]
and \(\|F\|_\infty\le n\), hence
\[
\boxed{
\sum_{t,k}M_{t,k}^2
\ll_{P,\eta}M^\eta n^5.
}
\tag{5}
\]

For any marked subfamily, its multiplicities \(m_{t,k}\) are pointwise dominated by the full ones (or by a bounded multiple if one retains boundedly many equivalent prime marks), so
\[
\boxed{
\sum_{t,k}m_{t,k}^2
\ll_{P,\eta}M^\eta n^5.
}
\tag{6}
\]

No positivity or independent-modulus hypothesis is used here.

## 2. Effective cross-sign support on a heavy scalar level

For \(m_t>0\), define
\[
\mathsf K(t)
=
\frac{m_t^2}{\sum_km_{t,k}^2}.
\tag{7}
\]
Then (6) gives
\[
\sum_t\frac{m_t^2}{\mathsf K(t)}
\ll M^\eta n^5.
\tag{8}
\]
Exactly as for the ordinary defect, for \(L,K\ge1\),
\[
\sum_{m_t\ge L,\ \mathsf K(t)\le K}m_t
\ll
M^\eta\frac{Kn^5}{L}.
\tag{9}
\]

Apply this to the retained fixed-ratio heavy family, where after the standard level trimming
\[
m_t\ge n^{1+\delta/2-o(1)}
\]
and total marked mass is \(n^{4-o(1)}\).  Taking \(K=n^{\delta/2-\varepsilon}\) and the harmless moment exponent much smaller than \(\varepsilon\), only \(o(n^4)\) marked records lie on levels violating
\[
\boxed{
\mathsf K(t)\ge n^{\delta/2-\varepsilon}.
}
\tag{10}
\]

Thus every retained heavy level is broad in **both**
\[
h_-=j-j'
\quad\text{and}\quad
h_+=j+j'.
\]

## 3. Eliminate all determinant-zero first-prime marks

Fix a retained heavy level \(t\).  Let \(\mathcal P_t\) be the possible first primes marking records on this level.  Since each \(p\in\mathcal P_t\) divides the same nonzero \(t\), and the prime range is polynomially large, \(|\mathcal P_t|=O(1)\).

Let
\[
S_t^-=
\{H:\ p\mid H\text{ for some }p\in\mathcal P_t\},
\]
and define \(S_t^+\) identically for the cross-sign defect.  Since both defects have magnitude at most \(2M\),
\[
|S_t^-|+|S_t^+|
\ll
\sum_{p\in\mathcal P_t}\left(1+\frac Mp\right).
\tag{11}
\]

At fixed ratio, the first-prime inverse has
\[
p\asymp n^2/D,
\qquad
M\asymp n^2,
\qquad
D=n^{o(1)},
\]
so
\[
|S_t^-|+|S_t^+|=n^{o(1)}.
\tag{12}
\]

Cauchy with the two effective-support bounds gives
\[
\sum_{H\in S_t^-}m_{t,H}^{(-)}
\le
m_t\sqrt{|S_t^-|/\mathsf H(t)}
=
m_t n^{-\delta/4+o(1)},
\tag{13}
\]
and
\[
\sum_{K\in S_t^+}m_{t,K}^{(+)}
\le
m_t\sqrt{|S_t^+|/\mathsf K(t)}
=
m_t n^{-\delta/4+o(1)}.
\tag{14}
\]

But by the exact determinant identity,
\[
\Delta\equiv0\pmod p
\quad\Longrightarrow\quad
p\mid h_-\ \text{or}\ p\mid h_+.
\]
Hence
\[
\boxed{
\text{determinant-zero first-prime-marked mass on every retained heavy level}
=
m_t n^{-\delta/4+o(1)}.
}
\tag{15}
\]
Summed over the retained family, this is \(o(n^4)\).

So after another harmless trimming one may impose
\[
\boxed{\Delta\not\equiv0\pmod p}
\tag{16}
\]
on every surviving marked record.

## 4. Shrinking-amplitude version

If \(\lambda\ge n^{-\sigma}\), the one-prime inverse uses
\[
p\asymp \lambda^4n^2/D,
\]
so
\[
1+M/p\le n^{4\sigma+o(1)}.
\]
Consequently both bad defect menus in (11) have size \(n^{4\sigma+o(1)}\), and the determinant-zero relative mass is
\[
\boxed{
n^{2\sigma-\delta/4+\varepsilon/2+o(1)}.
}
\tag{17}
\]
Thus the whole zero-determinant branch is negligible whenever
\[
\sigma<\delta/8
\]
with a small margin.  The example range \(\lambda\ge n^{-\delta/16}\) from the one-prime inverse lies safely inside this regime.

## 5. Near-injective nonzero-determinant refinement

Combine (16) with the bounded fibre theorem from the previous note:
for fixed
\[
(p,t,h_-,g,\Delta\bmod p),
\qquad \Delta\ne0,
\]
there are
\[
O_P((1+2M/p)^2)
\]
actual records.

At fixed ratio this is \(n^{o(1)}\).  Therefore the retained
\(n^{4-o(1)}\) first-prime-marked family occupies
\[
\boxed{
n^{4-o(1)}
}
\tag{18}
\]
distinct nonzero Type-II cells
\[
(p,t,h_-,g,\Delta\bmod p).
\]
Likewise, on every retained heavy level, the number of such cells is within a subpower factor of its marked record mass.

This is substantially stronger than merely knowing broad \((t,h)\) support: after removing a negligible set there is no slope-degenerate reservoir, and the refined nonzero-determinant cells are almost injective.

## 6. Remaining A01 target

The unresolved step is now purely aggregate:

> obtain a signed / large-sieve saving across the \(n^{4-o(1)}\) nonzero cells without summing absolute values over the common pair-score residue \(g\) or over \(\Delta\).

There is no longer a separate determinant-zero obstruction on the genuine fixed-ratio branch.  Any successor estimate may assume \(p\nmid h_-h_+\) and \(\Delta\ne0\).
