# A uniform true two-book area bound, without a derivative-balance hypothesis

In the notation of [the same-native derivative overlap](same-native-book-derivative-coupled-overlap.md), let the two actual disjoint pools within book j be in a single literal cell b_j modulo m=r², both of size at most t_j. Assume the two derivatives δ_j=F'(b_j) are units and distinct modulo m. F(X)=X³+kX on a common strict-sign injective piece at polynomial height. Set t=min(t₁,t₂), and require every represented physical nonzero gap to satisfy |h_i|≤mL. Given Z=Λ₁−Λ₂, the number of true representations
     
    F(a)−F(b)−F(c)+F(d)=Z

with a,b drawn from the first two genuine pools and c,d from the second two genuine pools is
     
    ≪_η M^η min{t₁²,t₂², 1+t+L²/m}.                           (1)

The estimate is for each pair, before any summation, with no balance in derivative labels. Consequently the pooled upper (5) in the linked note loses its entire term L√D Σ_δ B_δ²; its already established identical-derivative repeated-chord term is unchanged. In particular t≫L/√m by a power suffices for a power saving over t² without any condition on the shortest lattice direction. The genuine forced books have not been shown universally thick enough, so the essential area obstruction remains.

**Two complementary counts.** Put h₁=a−b, h₂=c−d, z_i=h_i/m. Taylor gives δ₁ z₁−δ₂ z₂≡Z/m mod m (no solutions if m does not divide Z). Choose a nonzero lattice vector (u,v) of minimal sup length λ from δ₁u−δ₂v≡0 mod m. Pigeonholing the residues of the linear form on [0,ceil√m]² gives λ≤ceil√m; both entries are nonzero since each axis vector would need length at least m and m=r²≥25. The already proved line-count and norm bound (4) of the linked note gives
     
    ≪M^η(1+t+L/λ+L²/m).                                        (2)

Here is the complementary bound
     
    ≪M^η t(1+Lλ/m),                                             (3)

which prices *lines*, disregarding their possible length. Interchange the books if necessary so the second one has t_j=t. Put A=v, B=u, so δ₂ A≡δ₁ B mod m, without requiring A or B a unit. Multiplying the true Taylor score identity by B and using m|h_i gives
     
    δ₂ K≡BZ mod m²,    K=A h₁−B h₂.
     
The unit δ₂ gives one residue class for K mod m²; since |K|≤2mLλ, at most O(1+Lλ/m) integer values of K occur. For each fixed K expose actual d in the smaller book. We have Bc=Bd+A h₁−K; multiplying F(a)−F(b)=Z+F(c)−F(d) by B³ and reducing modulo the **true nonzero h₁** gives
     
    h₁ | E(d)=B³(Z−F(d))+(Bd−K)³+kB²(Bd−K).

If K≠0 this is a quadratic polynomial in d with nonzero quadratic coefficient −3B²K. If K=0 it is the constant B³Z. Outside the case K=Z=0 it thus has at most two integral zeros. For E(d)≠0 enumerate signed divisors h₁ at subpower cost, then recover c from Bc, and a,b by the nonzero binary score divisor bound (or the fixed-gap quadratic). At each exceptional d spend at most t choices for actual c and complete a,b by the same bound. This is O(M^η t) overall for each such K, not t².

If K=Z=0 we may divide out gcd(A,B) and parametrize h₁=B j, h₂=A j with j≠0 integral. With S=a+b and c=d+Aj, expanding the exact equality and dividing by j gives
     
    3B S² = D j² +12 A²d j +12 A d² +4k(A−B),    D=4A³−B³≠0.

The coefficient D is nonzero since 4 is not a rational cube. The quadratic discriminant as a function of d is
     
    N(d)=48A(B³−A³)d²−16D k(A−B).

If A≠B, N is not identically zero. For nonzero N, (2Dj+12A²d)²−12DB S²=N has divisor-many bounded solutions uniformly in these polynomial-height coefficients: in a quadratic field count principal integral ideals of absolute norm |N| and generators in the bounded log interval (real quadratic units have uniform positive log spacing); a square coefficient gives two factors instead. The coefficient 12DB is nonzero. Then j,S determine the roots. At each of at most two exceptional d choose actual c in at most t ways and use the binary divisor bound. If A=B, K=Z=0 gives h₁=h₂; equal scores then give (a+b)²=(c+d)², and common strict sign gives the identical ordered chord, impossible in different derivative cells. This proves (3) in every case.

Let Y=L/√m and x=λ/√m. When x≥1/√t, (2) is O(M^η(1+t+Y²+Y√t)); otherwise (3) is O(M^η(t+Y√t)). Since 2Y√t≤Y²+t, the third entry in (1) follows. Its first two entries are the binary-score divisor bound applied after prescribing the smaller book's two actual endpoints. True weights of modulus ≤1 are dominated in absolute value by this count. The proof of (1) also works for composite m≥5 with both derivatives units, using the same affine-lattice covolume m and norm completion; the original proof (2) uses no primality in this fixed-pair step.

**Unequal true gap caps.** At the native scale q⁴≫M, the same bound holds with L² replaced by the product L₁L₂, for |h_i|≤mL_i. It is enough that 2L_i<m (automatic at that scale after discarding finitely many small M). Indeed scale the lattice coordinates by 1/L₁,1/L₂; its covolume is 1/D₀, D₀=L₁L₂/m. Let λ₀ be shortest sup length in this scaling. If λ₀>2, at most one gap point lies in the affine box and the known norm estimate including a degenerate gap costs O(M^η(1+t)). Otherwise both coordinates of the shortest unscaled vector (u,v) are nonzero because m>2L_i. The affine box intersects O(1+λ₀D₀) parallel lattice lines with O(1+1/λ₀) points each; the elementary bound behind (2) is therefore O(M^η(1+t+D₀+1/λ₀)). Pricing whole lines via (3), now |K|≤2mλ₀ L₁L₂, gives instead O(M^η t(1+λ₀D₀)). The smaller of 1/λ₀ and t λ₀D₀ is at most √(tD₀)≤(t+D₀)/2. Thus even with one wider book the unavoidable uniform term is the **area** L₁L₂/m, not the square of the larger width.
