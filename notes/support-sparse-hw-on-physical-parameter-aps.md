# Coefficient-height uniform sparse cubic eighth moment on one integer parameter interval

This is the one-dimensional \(U b^4\) bound underlying the localized AP receiver, not the unrestricted sparse endpoint. It is a self-contained form of [Hughes–Wooley, §4](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf).

Let \(Q(X)=aX^3+cX^2+dX+e\in\mathbb Z[X]\), \(a\ne0\), and \(B\) be any subset of an integer interval of length \(U\), with \(b=|B|\). Suppose the roots and coefficients have polynomial height in \(M\). Then for every \(\varepsilon>0\),
\[
T_8(B;Q)=\int_{\mathbb T}\Big|\sum_{x\in B}e(\alpha Q(x))\Big|^8d\alpha
\ll_\varepsilon M^\varepsilon U b^4.
\]
The implicit constant can depend on the fixed height exponent but is independent of the actual coefficients, translation, and pitch. The result includes \(Q(j)=P(r+dj)\), using the actual integer parameter \(j\); no replacement of the physical scalar equality by a joint moment is made.

Let \(S=\sum_{x\in B}e(\alpha Q(x))\) and \(D_h=\sum_{x,x+h\in B}e(\alpha(Q(x+h)-Q(x)))\). For \(m\ne0\), the number of ordered pairs with \(Q(x)-Q(y)=m\) is \(O_\varepsilon(M^\varepsilon)\): \(x-y\mid m\), and for fixed nonzero \(x-y\) the remaining condition is a quadratic with nonzero leading coefficient. The \(m=0\) multiplicity is at most \(3b\). Thus \(T_4(B;Q)\ll_\varepsilon M^\varepsilon b^2\).

From \(|S|^2=b+\sum_{h\ne0}D_h\) and Cauchy on \(O(U)\) lags,
\[
|S|^4\le C U b^2+ C U\sum_{h,k\ne0}
\sum_{x,x+h,x+k,x+h+k\in B}e(\alpha \Delta_k\Delta_hQ(x)),
\]
where the latter sum is real, and one first writes the exact expression \(|S|^4\le 2b^2+O(U)\sum_{h\ne0}|D_h|^2\) to justify the sign and isolate all \(k=0\) terms. The displayed differenced frequency is
\[
\Delta_k\Delta_h Q(x)=hk(6ax+3a(h+k)+2c).
\]
Each nonzero frequency \(m\) therefore has \(O_\varepsilon(M^\varepsilon)\) representations: \(hk\mid m\) and \((h,k)\) fixes \(x\). The zero frequency is also bounded in the sparse density, by \(b^2\) rather than \(U^2\): it imposes that both pairs of opposite corners have the same fixed sum \(C_0=-2c/(3a)\); picking \(x,x+h\) determines the remaining corners. Multiply the inequality by \(|S|^4\) and integrate. The isolated term and the zero differenced frequency are bounded by \(O(Ub^2T_4)\); the nonzero frequencies charge at most \(O_\varepsilon(M^\varepsilon U)\) for each of the \(b^4\) genuine ordered roots from \(|S|^4\).

**Several parameter APs.** If a set \(B\) is covered by \(L\) actual root AP segments for a fixed physical cubic, each of parameter length \(U\), assign each root to one segment. Minkowski and Cauchy give \(T_8(B)\ll_\varepsilon M^\varepsilon L^4 U b^4\). In CRT applications where \(L\ll_\varepsilon M^\varepsilon\), rechoose \(\varepsilon\) to absorb this factor. This assertion is not a literal linear loss in \(L\) for large covers.
