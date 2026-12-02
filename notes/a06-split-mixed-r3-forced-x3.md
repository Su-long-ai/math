# A06 — the split mixed elliptic r=3 branch cannot lose its (x^3) term

Status: **PROVED structural cleanup.**

This sharpens the mixed degree-three case in
`a06-split-infinity-elliptic-normal-forms.md`.

Use the split rational-infinity quartic model
[
u=\psi-G_2(x),\qquad
u^2+2G_2(x)u-R_1(x)=0,
]
where
[
\deg G_2=2,quad q=\operatorname{lc}(G_2)\ne0,
\qquad \deg R_1\le1.
]

For the mixed pole pattern (2P+Q), the short coordinate has the
normal form
[
s=\alpha u+\beta x+\gamma,qquad \alpha\ne0.
]
Eliminating (u=(s-\beta x-\gamma)/\alpha) gives
[
F(x,s)=
(s-\beta x-\gamma)^2
+2\alpha G_2(x)(s-\beta x-\gamma)
-\alpha^2R_1(x)=0.                                  	ag{1}
]

The first term has (x)-degree at most two and the last at most one.
The coefficient of (x^3) in the middle term is therefore exactly
[
oxed{-2\alpha q\beta.}                            	ag{2}
]

Since (alpha q\ne0), this coefficient vanishes if and only if
(eta=0).  But then
[
s=\alpha u+\gamma
]
has its only pole at (P), of order two.  Hence
[
\deg(s:C\to\mathbb P^1)=2,
]
not three.  This contradicts the defining mixed (r=3) pole
pattern (2P+Q).

Therefore every genuine split mixed (r=3) curve has
[
oxed{[x^3]F=-2\alpha q\beta\ne0.}                 	ag{3}
]

On an (x)-bin of width (U=n^{h+o(1)}) and a short-coordinate
interval of width (n^{u+o(1)}), the lopsided plane-curve estimate
therefore always sees (T\ge U^3), giving
[
\boxed{
\#C_{\rm bin}\ll_\eta n^{u/3+o(1)}.
}                                                       	ag{4}
]
Thus the apparent (x^3)-cancellation exception is not a third
elliptic case: it is exactly the already-separated degree-two
one-place branch.

The existing comparison (u/3<b/6) pays this mixed (r=3)
sector whenever (b>2u).  The residual (b\le2u) remains open;
this note removes only the false algebraic exception and does not
claim to close that residual.
