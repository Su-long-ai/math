# A06 — genus-two r=3 also collapses to a rank-two cubic moment

Status: **PROVED curve-level closure.**

Together with
`a06-affine-genus2-r2-ranktwo-moment-closure.md`,
this removes the entire genus-two part of the common weight-16 obstruction.

We use the coefficient-uniform cubic eighth-moment lemma proved there:
for every integral cubic (phi) of uniformly polynomial coefficient height,
every finite set (mathcal A) in an interval of length (O(M)), and every
(eta>0),
[
E_8(phi,mathcal A)ll M^{1+eta}|mathcal A|^4.        	ag{1}
]
The proof is the coefficient-height audit of Hughes--Wooley Theorem 4.1.

## 1. Triangular genus-two normal form

On the remaining genus-two (r=3) branch,
`a06-primitive-face-injectivity-and-low-gonality-normal-forms.md`
gives, after rescaling the unique anti-invariant generator by the short
coordinate (s=k_u),
[
k_b=A_b(x)+lambda_b s,qquad
k_v=A_v(x)+lambda_v s,                                  	ag{2}
]
where
[
A_b,A_vinmathbb Q[x],qquad
deg A_b,deg A_vle3,                                   	ag{3}
]
and all rational coefficients have polynomial height.

The score identity is
[
P(x)-B=d_us+d_bk_b+d_vk_v.
]
The anti-invariant coefficient vanishes:
[
d_u+d_blambda_b+d_vlambda_v=0.                         	ag{4}
]
Substituting (2) and using (4) leaves the exact invariant identity
[
oxed{
d_bA_b(x)+d_vA_v(x)=P(x)-B.
}                                                        	ag{5}
]

Because (P) is genuinely cubic, (5) implies
[
oxed{max(deg A_b,deg A_v)=3.}                       	ag{6}
]

Thus the triangular branch necessarily exposes a genuine cubic polynomial
in one face coordinate after subtracting a rational multiple of the short
coordinate.

## 2. If A_b is cubic

Assume first (deg A_b=3).  Choose a positive integer (D) of polynomial
height which clears the coefficients of both (A_b) and (lambda_b):
[
phi(x):=D A_b(x)inmathbb Z[x],qquad
E:=Dlambda_binmathbb Z.                               	ag{7}
]
Then (2) gives on every actual point
[
oxed{
phi(x)=Dk_b-E s.
}                                                        	ag{8}
]

The right side ranges in a rank-at-most-two integer progression with at
most
[
V_bll L_bL_u=n^{,b+u+o(1)}
              =n^{,2-v+o(1)}                            	ag{9}
]
coefficient labels.  The coefficients (D,E) may be large and the
presentation may be highly nonproper; only the displayed cardinality upper
is used.

Let (mathcal X) be the distinct actual roots on this curve and
(m=|mathcal X|).  Four-fold sums of (8) occupy (O(V_b)) values, hence
[
E_8(phi,mathcal X)ggrac{m^8}{V_b}.                  	ag{10}
]
Apply (1), with the actual root interval of length (O(M)):
[
rac{m^8}{V_b}
ll M^{1+eta}m^4.
]
Since (M=n^{2+o(1)}),
[
oxed{
mll n^{,1-v/4+o(1)}.
}                                                        	ag{11}
]

## 3. If A_v is cubic

The identical argument with a common denominator for
(A_v,lambda_v) gives an integral cubic
[
phi_v(x)=D_vk_v-E_v s
]
whose values lie in a rank-two progression of volume
[
V_vll L_vL_u
     =n^{,v+u+o(1)}
     =n^{,2-b+o(1)}.
]
Consequently
[
oxed{
mll n^{,1-b/4+o(1)}.
}                                                        	ag{12}
]

By (6), at least one of (11), (12) always applies.  Since
(b,vge1/2) in the high-(u) residual, this is a uniform fixed-power
deficit.

## 4. Entire genus-two weight-16 sector is closed

The degree-two short-coordinate branch has two subcases:

* non-affine Möbius: divisor-thin by
  ((cs-a)(cx+d)=bc-ad);
* affine: (mll n^{1-u/4+o(1)}) by the previous rank-two moment note.

The degree-three branch satisfies (11) or (12).

The rectangular projection theorem had already removed (rge4).
Therefore
[
oxed{
	ext{every genus-two subsidiary curve behind the weight-16 obstruction
has a fixed-power root deficit.}
}                                                        	ag{13}
]

No uniform genus-two integral-point theorem, Jacobian-rank estimate, or
class-group torsion estimate is used.

## 5. Remaining weight-16 geometry

After (13), the only positive-genus part of the common sampled weight-16
obstruction is **genus one**.  Its exact normal form remains
[
k_i=A_i(x)+(b_i+c_i x)psi,
]
with the two-dimensional anti-invariant space described in
`a06-elliptic-weight16-forces-low-weight-auxiliary.md`.

The next curve-level target is to find the analogous rank-reducing cubic
linear form on the elliptic branch, or prove that its absence forces the
special one-place/ramified elliptic models already paid elsewhere.
